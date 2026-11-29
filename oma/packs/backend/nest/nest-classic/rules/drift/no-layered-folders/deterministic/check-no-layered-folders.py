#!/usr/bin/env python3
"""GATE for rule: no-layered-folders (drift from nest-classic)."""
import argparse
import sys
from pathlib import Path

LAYERS = {"domain", "application", "infrastructure", "use-cases", "ports", "adapters"}
SKIP = {"node_modules", "dist", ".git", "examples"}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = [p for p in root.rglob("*") if p.is_dir() and p.name in LAYERS and not any(s in p.parts for s in SKIP)]
    for path in bad:
        print(f"FAIL: layer folder in a classic project: {path}")
    if bad:
        return 1
    print("PASS: no layered folders")
    return 0


if __name__ == "__main__":
    sys.exit(main())
