#!/usr/bin/env python3
"""check-segment-shape — a Next.js segment holds features, not file types.

No type folders (`components`, `pages`, `services`, `utils`, `helpers`, `hooks`) and no
loose non-reserved source files at the segment root (feature code lives in its own
folder). Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
RESERVED = json.loads((HERE.parents[1] / "module-reserved-words.json").read_text(encoding="utf-8"))

TYPE_FOLDERS = {"components", "services", "utils", "helpers", "hooks"}


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit a Next.js segment shape.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: module-root not found: {root}")
        return 2
    reserved = {w.lower() for w in RESERVED["reserved"]}
    ext = tuple(RESERVED["extensions"])
    failures = []

    for d in root.rglob("*"):
        if d.is_dir() and "node_modules" not in d.parts and d.name.lower() in TYPE_FOLDERS:
            failures.append(f"{d.relative_to(root)}: type folder '{d.name}' — name it after the feature")

    for f in root.iterdir():
        if f.is_file() and f.suffix in ext and f.stem.lower() not in reserved:
            failures.append(f"{f.name}: loose file at the segment root — move it into a feature folder")

    if failures:
        for x in failures:
            print(f"FAIL: [segment-shape] {x}")
        return 1
    print("PASS: [segment-shape] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
