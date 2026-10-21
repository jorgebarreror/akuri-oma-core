#!/usr/bin/env python3
"""GATE for rule: env-database-url (Neon/Prisma).

The Neon connection string must come from env (DATABASE_URL). No source file may
hardcode a `postgres://` / `postgresql://` literal.

- --action=audit : FAIL if a hardcoded connection literal appears in source.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

URL = re.compile(r"(?:postgres|postgresql)://[^\s\"']+")
SKIP = ("node_modules", "dist", ".git", ".neon", ".env.example", "prisma/migrations")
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
    ap = argparse.ArgumentParser(description="no hardcoded postgres connection literal")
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
        for m in URL.finditer(text):
            found.append((p, m.group(0)[:40]))

    if found:
        for p, lit in found:
            print(f"FAIL: hardcoded DB literal {lit!r} in {p}")
        print(f"FAIL: {len(found)} hardcoded connection literal(s)")
        return 1
    print("PASS: no hardcoded postgres connection literal in source")
    return 0


if __name__ == "__main__":
    sys.exit(main())
