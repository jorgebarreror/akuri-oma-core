#!/usr/bin/env python3
"""GATE for rule: postgres-least-privilege-role (Postgres).

A PostgreSQL connection string in source must not use the `postgres` superuser; the
application connects with a least-privilege role.

- --action=audit : FAIL when a superuser connection literal appears in source.
- --action=create/fix : report the offenders; FAIL if any remain.
- When none is found the gate PASSES.
"""

import argparse
import re
import sys
from pathlib import Path

SUPERUSER = re.compile(
    r"(?:postgres|postgresql)://postgres[:@/]|(?:user|username)\s*=\s*postgres\b",
    re.IGNORECASE,
)
SKIP_DIRS = ("node_modules", "dist", ".git", ".neon", "coverage")


def source_files(root: Path):
    exts = (".ts", ".js", ".mjs", ".cjs", ".py")
    return [
        p
        for p in root.rglob("*")
        if p.suffix in exts
        and not any(s in p.parts for s in SKIP_DIRS)
        and not any(s == p.name for s in ("prisma", "migrations"))
    ]


def main() -> int:
    ap = argparse.ArgumentParser(description="no postgres superuser connection literal in source")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    found = []
    for p in source_files(root):
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        for m in SUPERUSER.finditer(text):
            found.append((p, m.group(0)[:40]))

    if found:
        for p, lit in found:
            print(f"FAIL: superuser connection literal {lit!r} in {p}")
        print(f"FAIL: {len(found)} superuser connection literal(s)")
        return 1
    print("PASS: no postgres superuser connection literal in source")
    return 0


if __name__ == "__main__":
    sys.exit(main())
