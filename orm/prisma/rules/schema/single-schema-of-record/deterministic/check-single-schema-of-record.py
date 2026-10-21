#!/usr/bin/env python3
"""GATE for rule: single-schema-of-record (Prisma).

Exactly one `schema.prisma` must exist in the repository (excluding node_modules,
dist, .git). The schema is the single source of truth for the data model; ad-hoc DDL
and scattered schemas are drift.

- --action=audit  : FAIL if no schema exists, or if more than one is declared.
- --action=create/fix : report the offenders; FAIL if unresolved.
"""

import argparse
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", "dist", ".git", "coverage", ".next")


def schema_files(root: Path):
    return [p for p in root.rglob("schema.prisma") if not any(s in p.parts for s in SKIP_DIRS)]


def main() -> int:
    ap = argparse.ArgumentParser(description="exactly one schema.prisma (schema of record)")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    found = schema_files(root)
    if not found:
        print(f"FAIL: no schema.prisma found under {args.path}")
        return 1
    if len(found) > 1:
        for p in found:
            print(f"FAIL: multiple schemas of record: {p}")
        print(f"FAIL: {len(found)} schema.prisma files; exactly one is allowed")
        return 1
    print(f"PASS: single schema of record: {found[0]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
