#!/usr/bin/env python3
"""GATE for rule: no-global-layers (drift from nest-classic)."""
import argparse
import sys
from pathlib import Path

LAYERS = ("domain", "application", "infrastructure")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    base = root / "src" if (root / "src").is_dir() else root
    bad = [base / name for name in LAYERS if (base / name).is_dir()]
    for path in bad:
        print(f"FAIL: global layer in a classic project: {path}")
    if bad:
        return 1
    print("PASS: no global layers")
    return 0


if __name__ == "__main__":
    sys.exit(main())
