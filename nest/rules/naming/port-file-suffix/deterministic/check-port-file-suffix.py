#!/usr/bin/env python3
"""GATE for rule: port-file-suffix (NestJS).

A port — an `interface`, `abstract class` or `class` whose name ends in `Port` — MUST
live in a `*.port.ts` file. One thing in three flavors.
"""

import argparse
import re
import sys
from pathlib import Path

PORT = re.compile(r"^\s*(?:export\s+)?(?:default\s+)?(?:abstract\s+)?(?:interface|class)\s+(\w+Port)\b", re.MULTILINE)


def offenses(root: Path):
    out = []
    for p in root.rglob("*.ts"):
        if any(s in p.parts for s in ("node_modules", "dist")):
            continue
        if p.name.endswith((".spec.ts", ".test.ts", ".d.ts")):
            continue
        if PORT.search(p.read_text(encoding="utf-8", errors="ignore")) and not p.name.endswith(".port.ts"):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Port file suffix (NestJS).")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenses(root)
    if bad:
        for p in bad:
            print(f"FAIL: a *Port declaration lives outside *.port.ts: {p}")
        return 1
    print("PASS: *Port declarations use the .port.ts suffix")
    return 0


if __name__ == "__main__":
    sys.exit(main())
