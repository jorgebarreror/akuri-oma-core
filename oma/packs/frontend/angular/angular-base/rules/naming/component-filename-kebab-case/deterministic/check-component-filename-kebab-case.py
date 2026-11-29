#!/usr/bin/env python3
"""GATE for rule: component-filename-kebab-case (Angular).

One thing in three flavors, over a target directory:
- --action=audit : every *.ts basename must be kebab-case; else FAIL.
- --action=create: name/rename files into kebab-case (non-destructive on OK files).
- --action=fix   : rename offending files into kebab-case.

kebab-case = lowercase words separated by '-', before the first '.' extension.
Only applies to Angular; another technology states its own rule — they never mix.
"""

import argparse
import re
import sys
from pathlib import Path

KEBAB = re.compile(r"^[a-z][a-z0-9]*(-[a-z0-9]+)*$")
SKIP_DIRS = ("node_modules", "dist", "build", ".git", ".angular")


def files(root: Path):
    return [p for p in root.rglob("*.ts") if not any(s in p.parts for s in SKIP_DIRS)]


def is_kebab(name: str) -> bool:
    return bool(KEBAB.match(name.split(".")[0]))


def to_kebab(name: str) -> str:
    parts = name.split(".")
    stem = re.sub(r"(?<!^)(?=[A-Z])", "-", parts[0]).replace("_", "-").lower()
    return ".".join([stem] + parts[1:])


def main() -> int:
    ap = argparse.ArgumentParser(description="Angular component filename must be kebab-case.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    if args.action == "audit":
        bad = [p for p in files(root) if not is_kebab(p.name)]
        if bad:
            for p in bad:
                print(f"FAIL: not kebab-case: {p}")
            return 1
        print("PASS: every *.ts basename is kebab-case")
        return 0

    changed = 0
    for p in sorted(files(root)):
        if not is_kebab(p.name):
            target = p.with_name(to_kebab(p.name))
            if not target.exists():
                p.rename(target)
                changed += 1
                print(f"FIX: {p.name} -> {target.name}")
    print(f"PASS: action={args.action}, renamed={changed}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
