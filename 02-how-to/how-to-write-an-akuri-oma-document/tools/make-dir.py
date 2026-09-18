#!/usr/bin/env python3
"""DETERMINISTIC TOOL: make-dir

Creates a directory. Example of a TOOL that EXECUTES an ACTION (not only checks).

Contract: ENTRY ARGUMENTS in, RESULT out.

Usage:
    python3 tools/make-dir.py --path <target-directory>

Exit:
    0 -> PASS (directory created or already present)
    1 -> FAIL
"""

import argparse
import os
import sys


def main() -> int:
    parser = argparse.ArgumentParser(description="Create a directory.")
    parser.add_argument("--path", required=True, help="Directory to create.")
    args = parser.parse_args()

    try:
        os.makedirs(args.path, exist_ok=True)
        print(f"PASS: directory ready: {args.path}")
        return 0
    except OSError as exc:
        print(f"FAIL: could not create directory: {exc}")
        return 1


if __name__ == "__main__":
    sys.exit(main())