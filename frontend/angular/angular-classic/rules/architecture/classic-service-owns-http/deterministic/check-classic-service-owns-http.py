#!/usr/bin/env python3
"""GATE for rule: classic-service-owns-http (Angular classic)."""
import argparse
import re
import sys
from pathlib import Path

HTTP = re.compile(r"\bHttpClient\b|\bprovideHttpClient\b")
SKIP = {"node_modules", "dist", ".git", ".angular", "build"}


def main() -> int:
    ap = argparse.ArgumentParser(description="HTTP only in classic Angular services.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = []
    for component in root.rglob("*.component.ts"):
        if any(part in SKIP for part in component.parts):
            continue
        text = component.read_text(encoding="utf-8", errors="ignore")
        if HTTP.search(text):
            bad.append(component)
    for path in bad:
        print(f"FAIL: component uses HttpClient directly: {path}")
    if bad:
        return 1
    print("PASS: HTTP lives in services")
    return 0


if __name__ == "__main__":
    sys.exit(main())
