#!/usr/bin/env python3
"""DETERMINISTIC TOOL: doc-audit (doc <-> code audit).

Checks that the concrete references of a transversal document exist in an A3 repo:
- routes   (04-BACKEND)  -> grep the route pattern under the repo (e.g. apps/api/src)
- models   (03-PERSISTENCIA) -> grep the entity name under prisma models
- sketch   (06-FRONTEND-VISUAL) -> exists (validated by check-transversal)

Usage:
    python3 tools/audit-doc.py --path <transversal.md> --repo <a3-root> [--src <rel-dir>] [--json]

Exit:
    0 -> PASS (all references found) ; 1 -> FAIL (missing references)
"""

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from doc_lib import parse_frontmatter, read_file, section_positions  # noqa: E402


def main() -> int:
    parser = argparse.ArgumentParser(description="Audit a transversal doc against A3 code.")
    parser.add_argument("--path", required=True)
    parser.add_argument("--repo", required=True, help="A3 repository root.")
    parser.add_argument("--src", default=None, help="Relative source dir to search (default: repo root).")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()

    path = Path(args.path)
    repo = Path(args.repo).resolve()
    if not path.exists():
        print(f"FAIL: transversal not found: {path}")
        return 1
    if not repo.is_dir():
        print(f"FAIL: repo not found: {repo}")
        return 1
    search_root = (repo / args.src).resolve() if args.src else repo

    fm = parse_frontmatter(read_file(path))
    positions = section_positions(read_file(path))
    backend = positions.get("04-BACKEND", "")
    persist = positions.get("03-PERSISTENCIA", "")

    routes = fm_list(fm, "routes")
    models = fm_list(fm, "models")
    missing_routes, missing_models = [], []
    found_routes, found_models = [], []

    for route in routes:
        pat = _route_regex(route)
        hits = list(_grep(search_root, pat))
        if hits:
            found_routes.append({"route": route, "hits": hits[:3]})
            continue
        tail = route.rstrip("/").split("/")[-1]
        tail_hits = list(_grep(search_root, rf"['\"]{re.escape(tail)}['\"]"))
        if tail_hits:
            found_routes.append({"route": route, "hits": tail_hits[:3], "via": "suffix"})
        else:
            missing_routes.append(route)

    for model in models:
        pat = rf"(?i)\b{re.escape(model)}\b"
        hits = list(_grep(search_root, pat))
        if hits:
            found_models.append({"model": model, "hits": hits[:3]})
        else:
            missing_models.append(model)

    report = {
        "doc": str(path), "repo": str(repo), "src": str(search_root),
        "routes": {"declared": len(routes), "found": found_routes, "missing": missing_routes},
        "models": {"declared": len(models), "found": found_models, "missing": missing_models},
    }
    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print(f"AUDIT — {fm.get('epic')}.{fm.get('transversal')} vs {repo}")
        for r in found_routes:
            print(f"  OK   route {r['route']} -> {r['hits'][0]}")
        for r in missing_routes:
            print(f"  MISS route {r}")
        for m in found_models:
            print(f"  OK   model {m['model']} -> {m['hits'][0]}")
        for m in missing_models:
            print(f"  MISS model {m}")

    if missing_routes or missing_models:
        print(f"RESULT: FAIL ({len(missing_routes)} routes, {len(missing_models)} models not found in code)")
        return 1
    print("RESULT: PASS — every route/model reference exists in the repo")
    return 0



def _route_regex(route: str) -> str:
    """Regex for a route, treating `:param` and `{param}` as the same placeholder.

    NestJS builds the path from `@Controller(prefix)` + `@Get(path)`, so the full route
    lives in the OpenAPI baseline as `/x/{id}` while the document writes `/x/:id`.
    """
    out = []
    for index, part in enumerate(re.split(r":(\w+)", route)):
        if index % 2 == 0:
            out.append(re.escape(part))
        else:
            out.append(rf"(?::{re.escape(part)}|\{{[^}}]+\}})")
    return "".join(out)

def _grep(root: Path, pattern: str):
    """Yield '<relpath>:<line>' for first matches per file, bounded."""
    seen = 0
    for p in sorted(root.rglob("*")):
        if p.is_file() and p.suffix in {".ts", ".tsx", ".js", ".prisma", ".json", ".mjs"}:
            if any(seg in p.parts for seg in ("node_modules", ".git", ".next", "dist")):
                continue
            try:
                text = p.read_text(encoding="utf-8", errors="ignore")
            except OSError:
                continue
            for i, line in enumerate(text.splitlines(), 1):
                if re.search(pattern, line):
                    yield f"{p.relative_to(root)}:{i}"
                    seen += 1
                    break
            if seen >= 200:
                return


def fm_list(fm: dict, key: str) -> list[str]:
    raw = fm.get(key, "")
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    return [x.strip().strip("'\"") for x in re.split(r"[,\s]+", raw) if x.strip()]


if __name__ == "__main__":
    sys.exit(main())