#!/usr/bin/env python3
"""GATE for rule: classic-module-layout (NestJS classic)."""
import argparse
import sys
from pathlib import Path

LAYERS = {"domain", "application", "infrastructure", "use-cases", "ports", "adapters"}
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
        if any(child.is_dir() and list(child.glob("*.module.ts")) for child in folder.iterdir()):
            continue  # root aggregator (its modules are checked on their own)
        if not (list(folder.glob("*.controller.ts")) or list(folder.glob("*.service.ts"))):
            bad.append(f"{folder}: module has no controller or service")
        for child in folder.rglob("*"):
            if child.is_dir() and child.name in LAYERS:
                bad.append(f"{child}: layer folder in a classic module")
    for item in bad:
        print(f"FAIL: {item}")
    if bad:
        return 1
    print("PASS: classic module layout")
    return 0


if __name__ == "__main__":
    sys.exit(main())
