#!/usr/bin/env python3
"""GATE for rule: no-oma-anatomy (drift from angular-classic)."""
import argparse
import re
import sys
from pathlib import Path

OMA_DIRS = {"business", "sections", "integrators"}
OMA_SUFFIXES = (".page.ts", ".section.ts", ".integrator.ts")
MARKER = re.compile(r"@akuri-page\b")
SKIP = {"node_modules", "dist", ".git", ".angular", "build"}


def main() -> int:
    ap = argparse.ArgumentParser(description="No OMA anatomy in a classic Angular app.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = []
    for path in root.rglob("*"):
        if any(part in SKIP for part in path.parts):
            continue
        if path.is_dir() and path.name in OMA_DIRS:
            bad.append(f"{path}: OMA folder")
        elif path.is_file() and path.name.endswith(OMA_SUFFIXES):
            bad.append(f"{path}: OMA role file")
        elif path.is_file() and path.suffix == ".ts":
            if MARKER.search(path.read_text(encoding="utf-8", errors="ignore")):
                bad.append(f"{path}: @akuri-page marker")
    for item in sorted(set(bad)):
        print(f"FAIL: {item}")
    if bad:
        return 1
    print("PASS: no OMA anatomy")
    return 0


if __name__ == "__main__":
    sys.exit(main())
