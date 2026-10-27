#!/usr/bin/env python3
"""GATE for rule: route-file-suffix (Next.js).

A file that exports App Router HTTP method handlers (`export [async] function GET|POST|...`
or `export const GET =`) MUST be named `route.ts` (or `route.js`). One thing in three
flavors. Mirrors the Angular `component-file-suffix` concern in its own technology.
"""

import argparse
import re
import sys
from pathlib import Path

HANDLER = re.compile(
    r"export\s+(?:async\s+)?(?:function\s+|const\s+)(GET|POST|PUT|PATCH|DELETE|OPTIONS|HEAD)\b"
)
SKIP_DIRS = ("node_modules", ".next", "dist", "build", ".git")


def offenses(root: Path):
    out = []
    for p in list(root.rglob("*.ts")) + list(root.rglob("*.tsx")):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        if HANDLER.search(p.read_text(encoding="utf-8", errors="ignore")) and p.name not in ("route.ts", "route.js"):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Next.js route handlers live in route.ts.")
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
            print(f"FAIL: HTTP handler exported from a non-route.ts file: {p}")
        return 1
    print("PASS: route handlers live in route.ts")
    return 0


if __name__ == "__main__":
    sys.exit(main())
