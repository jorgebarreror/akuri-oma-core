#!/usr/bin/env python3
"""GATE for rule: classic-feature-layout (Angular classic)."""
import argparse
import sys
from pathlib import Path

OMA_DIRS = {"business", "sections", "integrators"}
SKIP = {"node_modules", "dist", ".git", ".angular", "build"}


def feature_folders(root: Path):
    markers = list(root.rglob("*.routes.ts")) + list(root.rglob("*.module.ts"))
    for marker in markers:
        if any(part in SKIP for part in marker.parts):
            continue
        if marker.name in ("app.routes.ts", "app.module.ts"):
            continue
        yield marker.parent


def main() -> int:
    ap = argparse.ArgumentParser(description="Classic Angular feature layout.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = []
    for folder in sorted(set(feature_folders(root))):
        if not any(folder.glob("*.component.ts")):
            bad.append(f"{folder}: classic feature has no *.component.ts")
        for child in folder.rglob("*"):
            if child.is_dir() and child.name in OMA_DIRS:
                bad.append(f"{child}: OMA folder in a classic feature")
    for item in sorted(set(bad)):
        print(f"FAIL: {item}")
    if bad:
        return 1
    print("PASS: classic feature layout")
    return 0


if __name__ == "__main__":
    sys.exit(main())
