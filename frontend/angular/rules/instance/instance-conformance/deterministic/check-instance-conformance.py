#!/usr/bin/env python3
"""GATE for rule: instance-conformance (Angular / Akuri-OMA).

Verifies that an Angular instance carries EVERYTHING Akuri-OMA requires — the same mechanisms
the boilerplate contemplates (core services, interceptors, guards, api-sdk, themes, design
system, layouts, modules/pages, i18n, …). The required layout is DECLARED in
`instance-manifest.json` (data-driven: extend the manifest, never this code).

Checks, in order:
  - required files        (each must exist)
  - required dirs         (each must exist)
  - required globs        (>= min matches)
  - content checks        (a file must contain/avoid some substrings)
  - forbidden globs       (must NOT exist — e.g. app.html, *.module.ts)
  - package dependencies  (declared in package.json)

- --action=audit : FAIL on any missing/forbidden/dependency item.
- --action=fix   : report the offenders (a human or `build-instance.py` completes the instance).

Usage: python3 check-instance-conformance.py [--path <instance>] [--manifest <file>] [--json]
"""

import argparse
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent          # …/deterministic
RULE = HERE.parent                              # …/instance-conformance
DEFAULT_MANIFEST = RULE / "instance-manifest.json"


def load_json(path: Path) -> dict:
    return json.loads(Path(path).read_text(encoding="utf-8"))


def offenses(root: Path, manifest: dict) -> list[str]:
    out: list[str] = []

    for f in manifest.get("requiredFiles", []):
        if not (root / f).is_file():
            out.append(f"missing file: {f}")

    for d in manifest.get("requiredDirs", []):
        if not (root / d).is_dir():
            out.append(f"missing dir: {d}")

    for g in manifest.get("requiredGlobs", []):
        found = [p for p in root.glob(g["glob"]) if p.is_file()]
        if len(found) < g.get("min", 1):
            out.append(f"missing pattern '{g['glob']}' (need >= {g.get('min', 1)}) — {g.get('why', '')}")

    for c in manifest.get("contentChecks", []):
        p = root / c["file"]
        if not p.is_file():
            out.append(f"content check on a missing file: {c['file']}")
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        for needle in c.get("contains", []):
            if needle not in text:
                out.append(f"{c['file']} must contain `{needle}`")
        for needle in c.get("absent", []):
            if needle in text:
                out.append(f"{c['file']} must NOT contain `{needle}`")

    for g in manifest.get("forbiddenGlobs", []):
        found = [p for p in root.glob(g["glob"]) if p.exists()]
        if found:
            out.append(f"forbidden '{g['glob']}' present ({len(found)}) — {g.get('why', '')}")

    deps = manifest.get("packageDependencies", [])
    if deps:
        pkg = root / "package.json"
        if not pkg.is_file():
            out.append("missing package.json (cannot verify dependencies)")
        else:
            data = json.loads(pkg.read_text(encoding="utf-8"))
            have = set(data.get("dependencies", {})) | set(data.get("devDependencies", {}))
            for dep in deps:
                if dep not in have:
                    out.append(f"package.json missing dependency: {dep}")

    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="An Angular instance carries everything Akuri-OMA requires.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".", help="instance root (the Angular workspace)")
    ap.add_argument("--manifest", default=str(DEFAULT_MANIFEST))
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    if not Path(args.manifest).is_file():
        print(f"FAIL: manifest not found: {args.manifest}")
        return 1

    manifest = load_json(Path(args.manifest))
    problems = offenses(root, manifest)

    if args.json:
        print(json.dumps({"id": manifest.get("id"), "pass": not problems, "offenses": problems}, indent=2))
        return 1 if problems else 0

    if problems:
        for p in problems:
            print(f"FAIL: {p}")
        print(f"FAIL: {len(problems)} issue(s) — complete the instance (see build-instance.py)")
        return 1

    print(f"PASS: instance conforms to '{manifest.get('id')}' ({len(manifest.get('requiredFiles', []))} files, "
          f"{len(manifest.get('requiredDirs', []))} dirs, {len(manifest.get('requiredGlobs', []))} patterns)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
