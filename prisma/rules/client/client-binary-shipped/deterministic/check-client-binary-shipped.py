#!/usr/bin/env python3
"""GATE for rule: client-binary-shipped (Prisma).

A multi-stage Dockerfile that runs `prisma generate` must copy the generated client
and query engine into the final stage (node_modules/.prisma, @prisma/client, or the
declared generator output). The Next.js standalone trace can miss the engine, so an
explicit COPY is required. If no Dockerfile generates the client the rule is NOT
APPLICABLE and PASSES.

- --action=audit : FAIL if a Dockerfile generates the client but never copies it.
- --action=create/fix : report the offenders; FAIL if unresolved.
"""

import argparse
import re
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", "dist", ".git", ".next")
SHIP = re.compile(r"COPY[^\n]*(?:\.prisma|@prisma[/\\]client|prisma[/\\]client)", re.IGNORECASE)


def dockerfiles(root: Path):
    return [p for p in root.rglob("Dockerfile*") if not any(s in p.parts for s in SKIP_DIRS)]


def main() -> int:
    ap = argparse.ArgumentParser(description="generated prisma client copied into the final stage")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    checked = 0
    offenders = []
    for p in dockerfiles(root):
        text = p.read_text(encoding="utf-8", errors="ignore")
        if "prisma generate" not in text:
            continue
        checked += 1
        if not SHIP.search(text):
            offenders.append(f"{p}: runs prisma generate but never COPYs the generated client/.prisma engine")

    if checked == 0:
        print("PASS: no Dockerfile generates the prisma client; rule not applicable")
        return 0
    if offenders:
        for o in offenders:
            print(f"FAIL: {o}")
        print(f"FAIL: {len(offenders)} image(s) missing the generated client")
        return 1
    print(f"PASS: {checked} image(s) ship the generated prisma client")
    return 0


if __name__ == "__main__":
    sys.exit(main())
