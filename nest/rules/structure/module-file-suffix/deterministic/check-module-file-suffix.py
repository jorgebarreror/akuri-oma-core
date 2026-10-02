#!/usr/bin/env python3
"""GATE for rule: module-file-suffix (NestJS).

A file that declares a NestJS module (`@Module(`) MUST be named `*.module.ts`.
One thing in three flavors.
"""

import argparse
import re
import sys
from pathlib import Path

MODULE = re.compile(r"@Module\s*\(")


def offenses(root: Path):
    out = []
    for p in root.rglob("*.ts"):
        if any(s in p.parts for s in ("node_modules", "dist")):
            continue
        if p.name.endswith((".spec.ts", ".test.ts", ".d.ts")):
            continue
        if MODULE.search(p.read_text(encoding="utf-8", errors="ignore")) and not p.name.endswith(".module.ts"):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Module file suffix (NestJS).")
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
            print(f"FAIL: @Module file not named *.module.ts: {p}")
        return 1
    print("PASS: module files use the .module.ts suffix")
    return 0


if __name__ == "__main__":
    sys.exit(main())
