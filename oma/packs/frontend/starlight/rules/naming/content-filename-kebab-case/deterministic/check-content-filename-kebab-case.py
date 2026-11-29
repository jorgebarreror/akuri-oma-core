#!/usr/bin/env python3
"""GATE for rule: content-filename-kebab-case (Starlight).

Every Starlight content page filename is kebab-case (a leading numeric ordering prefix is
allowed, e.g. `00-project-manifest.md`). Mirrors the Angular
`component-filename-kebab-case` concern in its own technology.
"""

import argparse
import re
import sys
from pathlib import Path

KEBAB = re.compile(r"^\d*[a-z][a-z0-9]*(-[a-z0-9]+)*$")
SKIP_DIRS = ("node_modules", ".astro", "dist", "build", ".git")


def is_kebab(name: str) -> bool:
    return bool(KEBAB.match(name.split(".")[0]))


def main() -> int:
    ap = argparse.ArgumentParser(description="Starlight content filename must be kebab-case.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    files = []
    for p in list(root.rglob("*.md")) + list(root.rglob("*.mdx")):
        if any(s in p.parts for s in SKIP_DIRS):
            continue
        if p.is_file() and "content" in p.parts:
            files.append(p)
    if not files:
        print("PASS: no Starlight content pages under the target")
        return 0
    bad = [p for p in files if not is_kebab(p.name)]
    if bad:
        for p in bad:
            print(f"FAIL: content filename not kebab-case: {p}")
        return 1
    print(f"PASS: all {len(files)} content filenames are kebab-case")
    return 0


if __name__ == "__main__":
    sys.exit(main())
