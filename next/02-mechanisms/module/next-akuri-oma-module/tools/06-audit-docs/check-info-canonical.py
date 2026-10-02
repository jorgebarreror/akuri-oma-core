#!/usr/bin/env python3
"""check-info-canonical — docs/info files are canonical `NN-name.md`.

If a `docs/info/` folder exists, every file matches `NN-kebab.md`.
Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path

CANON = re.compile(r"^\d{2}-[a-z0-9]+(-[a-z0-9]+)*\.md$")


def main() -> int:
    ap = argparse.ArgumentParser(description="docs/info files are canonical.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: [info-canonical] module-root not found: {root}")
        return 1
    failures = []
    for info in root.rglob("docs/info"):
        if info.is_dir():
            for p in info.iterdir():
                if p.is_file() and not CANON.match(p.name):
                    failures.append(f"{p.relative_to(root)}: expected NN-name.md")
    if failures:
        for f in failures:
            print(f"FAIL: [info-canonical] {f}")
        return 1
    print("PASS: [info-canonical] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
