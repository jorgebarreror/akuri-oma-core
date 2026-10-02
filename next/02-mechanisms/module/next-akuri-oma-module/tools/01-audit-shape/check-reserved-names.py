#!/usr/bin/env python3
"""check-reserved-names — App Router reserved files are exactly lowercase.

A near-miss (`Page.tsx`, `Layout.tsx`) is not a route/shell in Next.js; the gate fails
so the mistake surfaces instead of silently doing nothing.

Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
RESERVED = json.loads((HERE.parents[1] / "module-reserved-words.json").read_text(encoding="utf-8"))


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit App Router reserved file names.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: module-root not found: {root}")
        return 2
    reserved = [w.lower() for w in RESERVED["reserved"]]
    ext = tuple(RESERVED["extensions"])
    failures = []
    for p in root.rglob("*"):
        if not p.is_file() or p.suffix not in ext or "node_modules" in p.parts:
            continue
        stem = p.stem
        if stem.lower() in reserved and stem != stem.lower():
            failures.append(f"{p.relative_to(root)}: reserved name must be lowercase '{stem.lower()}'")
    if failures:
        for f in failures:
            print(f"FAIL: [reserved-names] {f}")
        return 1
    print("PASS: [reserved-names] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
