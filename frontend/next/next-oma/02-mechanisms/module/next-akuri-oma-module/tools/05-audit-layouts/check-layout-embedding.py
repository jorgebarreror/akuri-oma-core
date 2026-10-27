#!/usr/bin/env python3
"""check-layout-embedding — a layout renders its children.

A `layout.tsx` is the shell; it must render `{children}` (the nested page/shell).
Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", ".next", ".git")


def main() -> int:
    ap = argparse.ArgumentParser(description="A layout renders its children.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: [layout-embedding] module-root not found: {root}")
        return 1
    failures = []
    for p in root.rglob("layout.tsx"):
        if any(s in p.parts for s in SKIP_DIRS):
            continue
        if "{children}" not in p.read_text(encoding="utf-8", errors="ignore"):
            failures.append(f"{p.relative_to(root)}: layout does not render {{children}}")
    if failures:
        for f in failures:
            print(f"FAIL: [layout-embedding] {f}")
        return 1
    print("PASS: [layout-embedding] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
