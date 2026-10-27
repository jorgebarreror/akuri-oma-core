#!/usr/bin/env python3
"""GATE for rule: no-classic-feature-shell (drift from angular-oma)."""
import argparse
import sys
from pathlib import Path

SLOTS = ("modules", "features")
OMA_FOLDERS = ("pages", "business", "sections", "integrators")
SKIP = {"node_modules", "dist", ".git", ".angular", "build"}


def feature_folders(root: Path):
    for slot in SLOTS:
        for base in root.rglob(slot):
            if not base.is_dir() or any(part in SKIP for part in base.parts):
                continue
            for child in sorted(base.iterdir()):
                if child.is_dir() and child.name not in OMA_FOLDERS:
                    yield child


def main() -> int:
    ap = argparse.ArgumentParser(description="No classic feature shell in an OMA app.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = []
    for folder in feature_folders(root):
        has_routes = any(folder.glob("*.routes.ts"))
        root_component = any(folder.glob("*.component.ts"))
        has_page_anatomy = any((folder / name).is_dir() for name in OMA_FOLDERS)
        if has_routes and root_component and not has_page_anatomy:
            bad.append(f"{folder}: classic shell (routes + root component, no page anatomy)")
    for item in sorted(set(bad)):
        print(f"FAIL: {item}")
    if bad:
        return 1
    print("PASS: no classic feature shell")
    return 0


if __name__ == "__main__":
    sys.exit(main())
