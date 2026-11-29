#!/usr/bin/env python3
"""List the declared A3 instances (each project's `.akuri/02-instance-pool`).

Each instance doc (doc-type INSTANCE) declares, in its frontmatter, which instance
exists (layer + technology), where it lives in A3 (repo-location, entry-point), its
status and the RULESETs that govern it.

Usage:
    python3 tools/list-instances.py [--project <p>] [--technology <t>] [--layer <l>] [--json]

Exit: 0 always (empty list when nothing matches).
"""

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _akuri import candidates, project_akuri_root, projects  # noqa: E402


def frontmatter(text):
    if not text.startswith("---\n"):
        return {}
    end = text.find("\n---", 4)
    if end == -1:
        return {}
    out = {}
    for line in text[4:end].splitlines():
        m = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if m:
            out[m.group(1)] = m.group(2).strip()
    return out


def parse_list(raw):
    raw = raw.strip()
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    return [x.strip() for x in re.split(r"[,\s]+", raw) if x.strip()]


def main() -> int:
    ap = argparse.ArgumentParser(description="List the declared A3 instances.")
    ap.add_argument("--project")
    ap.add_argument("--technology")
    ap.add_argument("--layer")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    targets = []
    if args.project:
        targets = [(args.project, pool) for pool in candidates(args.project, "02-instance-pool")]
    else:
        for project in sorted(projects()):
            targets.extend((project, pool) for pool in candidates(project, "02-instance-pool"))

    rows = []
    for project, pool in targets:
        if not pool.is_dir():
            continue
        for path in sorted(pool.rglob("*.md")):
            if path.name == "README.md":
                continue
            f = frontmatter(path.read_text(encoding="utf-8"))
            if f.get("doc-type") != "INSTANCE":
                continue
            if args.technology and f.get("technology") != args.technology:
                continue
            if args.layer and f.get("layer") != args.layer:
                continue
            rows.append({
                "project": project,
                "layer": f.get("layer"),
                "technology": f.get("technology"),
                "instance": f.get("instance"),
                "repo_location": f.get("repo-location"),
                "path": f.get("path"),
                "entry_point": f.get("entry-point"),
                "status": f.get("status"),
                "ruleset": parse_list(f.get("ruleset", "")),
                "file": str(path),
            })

    if args.json:
        print(json.dumps(rows, indent=2))
    else:
        for r in rows:
            print(f"{r['project']:<14} {r['layer']:<12} {r['technology']:<16} {r['status']:<11} {r['repo_location']}")
        print(f"({len(rows)} instances)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
