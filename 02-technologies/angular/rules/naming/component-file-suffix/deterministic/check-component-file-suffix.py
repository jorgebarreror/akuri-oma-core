#!/usr/bin/env python3
"""GATE for rule: component-file-suffix (Angular).

A file that declares an Angular component (`@Component(`) MUST be named
`*.component.ts`. One thing in three flavors.
"""

import argparse
import re
import sys
from pathlib import Path

COMPONENT = re.compile(r"@Component\s*\(")


def offenses(root: Path):
    out = []
    for p in root.rglob("*.ts"):
        if any(s in p.parts for s in ("node_modules", "dist")):
            continue
        if COMPONENT.search(p.read_text(encoding="utf-8", errors="ignore")) and not p.name.endswith(".component.ts"):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Angular component files end with .component.ts.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenses(root)
    if bad:
        for p in bad:
            print(f"FAIL: @Component in a non-.component.ts file: {p}")
        return 1
    print("PASS: component files end with .component.ts")
    return 0


if __name__ == "__main__":
    sys.exit(main())
