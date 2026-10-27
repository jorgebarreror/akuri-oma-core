#!/usr/bin/env python3
"""check-path-exists — the module-root exists. Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage."""
import argparse
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser(description="The module-root exists.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: [path-exists] module-root not found: {root}")
        return 1
    print("PASS: [path-exists] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
