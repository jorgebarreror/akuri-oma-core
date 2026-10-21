#!/usr/bin/env python3
"""GATE for rule: migration-naming (Prisma).

Every folder under prisma/migrations/ (except migration_lock.toml) must match
`^[0-9]{1,14}_[a-z0-9_]+$` (a numeric prefix, canonically a 14-digit timestamp) and
contain a migration.sql.

- --action=audit : FAIL listing folders that violate the pattern or lack migration.sql.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

NAME = re.compile(r"^[0-9]{1,14}_[a-z0-9_]+$")
SKIP_DIRS = ("node_modules", "dist", ".git", ".next")


def migrations_dir(root: Path):
    p = root / "prisma" / "migrations"
    if p.is_dir():
        return p
    for d in root.rglob("migrations"):
        if any(c.is_dir() for c in d.iterdir()):
            return d
    return p


def main() -> int:
    ap = argparse.ArgumentParser(description="migration folders are <timestamp>_<snake_name>")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    base = migrations_dir(root)
    if not base.is_dir():
        print(f"FAIL: no migrations directory under {args.path}")
        return 1

    offenders = []
    for d in sorted(base.iterdir()):
        if not d.is_dir():
            continue
        if not NAME.match(d.name):
            offenders.append(f"{d}: folder name not <timestamp>_<snake_name>")
        if not (d / "migration.sql").exists():
            offenders.append(f"{d}: missing migration.sql")

    if offenders:
        for o in offenders:
            print(f"FAIL: {o}")
        print(f"FAIL: {len(offenders)} naming offense(s)")
        return 1
    print("PASS: migration folders follow <timestamp>_<snake_name> with migration.sql")
    return 0


if __name__ == "__main__":
    sys.exit(main())
