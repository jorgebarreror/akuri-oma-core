#!/usr/bin/env python3
"""check-not-empty — the module-root has at least one source file. Entry: --module-root <dir>."""
import argparse
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser(description="The module is not empty.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: [not-empty] module-root not found: {root}")
        return 1
    if not any(root.rglob("*.tsx")) and not any(root.rglob("*.ts")):
        print("FAIL: [not-empty] the module has no source files")
        return 1
    print("PASS: [not-empty] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
