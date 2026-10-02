#!/usr/bin/env python3
"""check-test-runner — the project declares a test script (a behavior gate exists).

The nearest `package.json` at or above the module root has a `scripts.test` entry, so the
module ships with a runnable behavior gate. Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL.
"""
import argparse
import json
import sys
from pathlib import Path


def find_package(root: Path):
    for d in [root, *root.parents]:
        pkg = d / "package.json"
        if pkg.exists():
            return pkg
    return None


def main() -> int:
    ap = argparse.ArgumentParser(description="The project declares a test script.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: [test-runner] module-root not found: {root}")
        return 1
    pkg = find_package(root)
    if pkg is None:
        print("FAIL: [test-runner] no package.json found at or above the module")
        return 1
    try:
        scripts = json.loads(pkg.read_text(encoding="utf-8")).get("scripts", {})
    except Exception as ex:
        print(f"FAIL: [test-runner] cannot read {pkg}: {ex}")
        return 1
    if not scripts.get("test"):
        print(f"FAIL: [test-runner] {pkg} declares no scripts.test")
        return 1
    print("PASS: [test-runner] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
