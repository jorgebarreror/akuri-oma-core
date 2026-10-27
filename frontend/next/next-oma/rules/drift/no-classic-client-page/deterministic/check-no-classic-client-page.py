#!/usr/bin/env python3
"""GATE for rule: no-classic-client-page (drift from next-oma)."""
import argparse
import re
import sys
from pathlib import Path

CLIENT = re.compile(r"""^\s*['"]use client['"]""", re.MULTILINE)
MARKER = re.compile(r"@akuri-page\b")
SKIP = {"node_modules", ".next", "dist", "build", ".git"}


def main() -> int:
    ap = argparse.ArgumentParser(description="No bare client pages in a Next OMA app.")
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
        if not CLIENT.search(text) or MARKER.search(text):
            continue
        stem = page.name[: -len(".tsx")]
        layer = page.parent / f"{stem}.data.ts"
        contract = page.parent / f"{stem}.contract.ts"
        if not layer.is_file() and not contract.is_file():
            bad.append(f"{page}: bare client page (no @akuri-page, no data/contract layer)")
    for item in sorted(set(bad)):
        print(f"FAIL: {item}")
    if bad:
        return 1
    print("PASS: no classic client page")
    return 0


if __name__ == "__main__":
    sys.exit(main())
