#!/usr/bin/env python3
"""GATE for rule: migration-naming (Prisma).

The migration directory is fixed next to the schema: `<schema-dir>/migrations`.
There is no recursive fallback: a `migrations/` folder elsewhere is not audited.
Every folder there must match `^[0-9]{1,14}_[a-z0-9_]+$` (a numeric prefix,
canonically a 14-digit timestamp) and contain a migration.sql. If no
`schema.prisma` exists the rule cannot be applied and FAILS.

- --action=audit : FAIL listing folders that violate the pattern, lack
  migration.sql, or when the schema's migrations directory is absent.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

NAME = re.compile(r"^[0-9]{1,14}_[a-z0-9_]+$")
SKIP_DIRS = ("node_modules", "dist", ".git", ".next")


def schema_dirs(root: Path):
    out = []
    for schema in sorted(root.rglob("schema.prisma")):
        if any(part in SKIP_DIRS for part in schema.relative_to(root).parts):
            continue
        if schema.parent not in out:
            out.append(schema.parent)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="migration folders are <timestamp>_<snake_name>")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    schemas = schema_dirs(root)
    if not schemas:
        print("FAIL: no schema.prisma")
        return 1

    offenders = []
    for schema_dir in schemas:
        base = schema_dir / "migrations"
        if not base.is_dir():
            offenders.append(f"{base}: missing migrations directory")
            continue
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
