#!/usr/bin/env python3
"""GATE for rule: migrations-exist (Prisma).

`prisma/migrations/` must exist and hold at least one migration folder, each with a
`migration.sql`. Evolve the schema through Prisma Migrate, never by ad-hoc DDL.

- --action=audit : FAIL if the migrations folder is absent or has no migration.
- --action=create/fix : report the offenders; FAIL if none resolved.
"""

import argparse
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", "dist", ".git", ".next")


def migrations_dir(root: Path):
    p = root / "prisma" / "migrations"
    if p.is_dir():
        return p
    found = [d for d in root.rglob("migrations") if (d / "migration_lock.toml").exists() or any((c / "migration.sql").exists() for c in d.iterdir() if c.is_dir())]
    return found[0] if found else (root / "prisma" / "migrations")


def count_migrations(base: Path) -> int:
    if not base.is_dir():
        return 0
    return sum(1 for d in base.iterdir() if d.is_dir() and (d / "migration.sql").exists())


def main() -> int:
    ap = argparse.ArgumentParser(description="prisma/migrations exists with migration.sql")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    base = migrations_dir(root)
    n = count_migrations(base)
    if n == 0:
        print(f"FAIL: no prisma migration found under {base}")
        return 1
    print(f"PASS: {n} prisma migration(s) with migration.sql")
    return 0


if __name__ == "__main__":
    sys.exit(main())
