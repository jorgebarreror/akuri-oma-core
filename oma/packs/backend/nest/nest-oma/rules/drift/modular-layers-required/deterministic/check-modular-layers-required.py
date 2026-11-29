#!/usr/bin/env python3
"""GATE for rule: modular-layers-required (NestJS modular-hexagonal)."""
import argparse
import sys
from pathlib import Path

LAYERS = {"domain", "application", "interface", "infrastructure"}
SKIP = {"node_modules", "dist", ".git"}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = []
    for module in root.rglob("*.module.ts"):
        if any(part in SKIP for part in module.parts):
            continue
        folder = module.parent
        if module.name == "app.module.ts":
            continue
        if {"common", "core", "shared"} & set(folder.parts):
            continue  # infrastructure modules
        if "infrastructure" in folder.parts:
            continue  # adapter/provider registration modules, not feature modules
        if folder.name == "health":
            continue  # infrastructure endpoint, not a feature module
        if not any((folder / layer).is_dir() for layer in LAYERS):
            bad.append(folder)
    for folder in bad:
        print(f"FAIL: modular module without layer folders: {folder}")
    if bad:
        return 1
    print("PASS: modular modules have layers")
    return 0


if __name__ == "__main__":
    sys.exit(main())
