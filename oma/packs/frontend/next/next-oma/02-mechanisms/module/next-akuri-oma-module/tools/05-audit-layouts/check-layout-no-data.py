#!/usr/bin/env python3
"""check-layout-no-data — a layout owns the shell, never a page's data.

A `layout.tsx` must not import a `*.data.ts`. Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL.
"""
import argparse
import re
import sys
from pathlib import Path

IMPORT = re.compile(r"""from\s+['"]([^'"]+)['"]""")
SKIP_DIRS = ("node_modules", ".next", ".git")


def main() -> int:
    ap = argparse.ArgumentParser(description="A layout does not own page data.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: [layout-no-data] module-root not found: {root}")
        return 1
    failures = []
    for p in root.rglob("layout.tsx"):
        if any(s in p.parts for s in SKIP_DIRS):
            continue
        for spec in IMPORT.findall(p.read_text(encoding="utf-8", errors="ignore")):
            if spec.endswith(".data") or spec.endswith(".data.ts"):
                failures.append(f"{p.relative_to(root)}: layout imports a data layer '{spec}'")
    if failures:
        for f in failures:
            print(f"FAIL: [layout-no-data] {f}")
        return 1
    print("PASS: [layout-no-data] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
