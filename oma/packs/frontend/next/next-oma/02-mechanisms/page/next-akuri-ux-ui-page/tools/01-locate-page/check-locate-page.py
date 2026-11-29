#!/usr/bin/env python3
"""check-locate-page — the page exists. Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage."""
import argparse
import sys
from pathlib import Path

PAGE_FILES = ("page.tsx", "page.jsx", "page.ts", "page.js")


def emit(scope, failures):
    if failures:
        for f in failures:
            print(f"FAIL: [{scope}] {f}")
        return 1
    print(f"PASS: [{scope}] ok")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Locate the UX/UI page.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    root = Path(args.page_root)
    failures = []
    if not root.is_dir():
        failures.append(f"page-root not found: {root}")
    elif not any((root / f).exists() for f in PAGE_FILES):
        failures.append(f"no page file in {root}")
    return emit("locate-page", failures)


if __name__ == "__main__":
    sys.exit(main())
