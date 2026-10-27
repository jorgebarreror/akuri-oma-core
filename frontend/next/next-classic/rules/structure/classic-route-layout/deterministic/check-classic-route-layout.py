#!/usr/bin/env python3
"""GATE for rule: classic-route-layout (Next.js classic)."""
import argparse
import re
import sys
from pathlib import Path

DEFAULT = re.compile(r"^\s*export\s+default\b", re.MULTILINE)
SKIP = {"node_modules", ".next", "dist", "build", ".git"}


def main() -> int:
    ap = argparse.ArgumentParser(description="Classic Next.js route layout.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = []
    for page in root.rglob("page.tsx"):
        if any(part in SKIP for part in page.parts):
            continue
        text = page.read_text(encoding="utf-8", errors="ignore")
        if not DEFAULT.search(text):
            bad.append(f"{page}: page.tsx has no default export")
        layout = page.parent / "layout.tsx"
        if layout.is_file() and not DEFAULT.search(layout.read_text(encoding="utf-8", errors="ignore")):
            bad.append(f"{layout}: layout.tsx has no default export")
    for item in sorted(set(bad)):
        print(f"FAIL: {item}")
    if bad:
        return 1
    print("PASS: classic route layout")
    return 0


if __name__ == "__main__":
    sys.exit(main())
