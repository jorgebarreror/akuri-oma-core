#!/usr/bin/env python3
"""check-input — the origin page (HTML) is present.

The HTML→page conversion ingests an approved HTML at `<page-root>/docs/originals/index.html`
(or a file given with --input). Entry: --page-root <dir> [--input <file>]. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import sys
from pathlib import Path


def emit(scope, failures):
    if failures:
        for f in failures:
            print(f"FAIL: [{scope}] {f}")
        return 1
    print(f"PASS: [{scope}] ok")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Locate the origin HTML of a page conversion.")
    ap.add_argument("--page-root", required=True)
    ap.add_argument("--input", default="")
    args = ap.parse_args()
    root = Path(args.page_root)
    if not root.is_dir():
        print(f"FAIL: page-root not found: {root}")
        return 2
    candidate = Path(args.input) if args.input else root / "docs" / "originals" / "index.html"
    failures = []
    if not candidate.exists():
        failures.append(f"origin HTML not found: {candidate}")
    elif candidate.stat().st_size == 0:
        failures.append(f"origin HTML is empty: {candidate}")
    return emit("locate-input", failures)


if __name__ == "__main__":
    sys.exit(main())
