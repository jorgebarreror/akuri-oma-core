#!/usr/bin/env python3
"""GATE for rule: no-http-in-page (Flutter).

A Flutter page/screen reaches the backend ONLY through a repository/service; it MUST NOT
import `package:http/` or `package:dio/` directly. Mirrors the Angular
`no-http-client-in-page` concern in its own technology.
"""

import argparse
import re
import sys
from pathlib import Path

NEEDLES = ("package:http/", "package:dio/", "package:dio/dio.dart")
SKIP_DIRS = ("node_modules", ".dart_tool", "build", ".git")


def is_page(p: Path) -> bool:
    return p.name.endswith("_page.dart") or p.name.endswith("_screen.dart")


def offenses(root: Path):
    out = []
    for p in root.rglob("*.dart"):
        if any(s in p.parts for s in SKIP_DIRS) or not p.is_file() or not is_page(p):
            continue
        if any(n in p.read_text(encoding="utf-8", errors="ignore") for n in NEEDLES):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Flutter page must not use http/dio directly.")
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
            print(f"FAIL: direct HTTP in page: {p}")
        print("FAIL: reach the backend through a repository/service, not http/dio")
        return 1
    print("PASS: no direct http/dio in pages")
    return 0


if __name__ == "__main__":
    sys.exit(main())
