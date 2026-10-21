#!/usr/bin/env python3
"""check-naming-consistency — child segment folders are kebab-case.

Dynamic `[param]`, group `(name)` and private `_name` folders are exempt.
Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path

KEBAB = re.compile(r"^[a-z][a-z0-9]*(-[a-z0-9]+)*$")


def main() -> int:
    ap = argparse.ArgumentParser(description="Child segment folders are kebab-case.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: [naming-consistency] module-root not found: {root}")
        return 1
    failures = []
    for d in sorted(root.iterdir()):
        if not d.is_dir() or d.name == "node_modules":
            continue
        if d.name.startswith("_") or d.name.startswith("(") or d.name.startswith("["):
            continue
        if not KEBAB.match(d.name):
            failures.append(f"{d.name}/: segment folder is not kebab-case")
    if failures:
        for f in failures:
            print(f"FAIL: [naming-consistency] {f}")
        return 1
    print("PASS: [naming-consistency] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
