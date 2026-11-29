#!/usr/bin/env python3
"""check-readme — the module documents itself (rule 6: document always).

The module root carries a `README.md`. Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL.
"""
import argparse
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser(description="The module has a README.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: [readme] module-root not found: {root}")
        return 1
    if not (root / "README.md").exists():
        print("FAIL: [readme] the module has no README.md")
        return 1
    print("PASS: [readme] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
