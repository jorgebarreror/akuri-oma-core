#!/usr/bin/env python3
"""GATE for rule: page-descriptor-declared (Next.js).

Every page MUST declare its descriptor: a colocated `<page>.contract.ts` next to its
`page.tsx`, or the `@akuri-page` marker inside it. Exit: 0 PASS; 1 FAIL; 2 invalid path.
"""
import argparse
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", ".next", "dist", "build", ".git")
MARKER = "@akuri-page"


def main() -> int:
    ap = argparse.ArgumentParser(description="Every Next.js page declares its descriptor.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    bad = []
    for p in root.rglob("page.tsx"):
        if any(s in p.parts for s in SKIP_DIRS):
            continue
        has_contract = any(p.parent.glob("*.contract.ts")) or any(p.parent.glob("*.contract.tsx"))
        has_marker = MARKER in p.read_text(encoding="utf-8", errors="ignore")
        if not (has_contract or has_marker):
            bad.append(p)
    if bad:
        for p in bad:
            print(f"FAIL: page without a descriptor (<page>.contract.ts or @akuri-page): {p}")
        return 1
    print("PASS: every page declares its descriptor")
    return 0


if __name__ == "__main__":
    sys.exit(main())
