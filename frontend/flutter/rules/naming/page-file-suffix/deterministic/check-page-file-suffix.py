#!/usr/bin/env python3
"""GATE for rule: page-file-suffix (Flutter).

A class whose name ends in `Page` MUST live in a `*_page.dart` file. One thing in three
flavors.
"""

import argparse
import re
import sys
from pathlib import Path

PAGE = re.compile(r"^\s*(?:abstract\s+)?class\s+(\w+Page)\b", re.MULTILINE)
SKIP_DIRS = ("node_modules", ".dart_tool", "build", ".git")


def offenses(root: Path):
    out = []
    for p in root.rglob("*.dart"):
        if any(s in p.parts for s in SKIP_DIRS) or not p.is_file() or p.name.endswith("_test.dart"):
            continue
        if PAGE.search(p.read_text(encoding="utf-8", errors="ignore")) and not p.name.endswith("_page.dart"):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Flutter page files end with _page.dart.")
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
            print(f"FAIL: a *Page class lives outside *_page.dart: {p}")
        return 1
    print("PASS: *Page classes use the _page.dart suffix")
    return 0


if __name__ == "__main__":
    sys.exit(main())
