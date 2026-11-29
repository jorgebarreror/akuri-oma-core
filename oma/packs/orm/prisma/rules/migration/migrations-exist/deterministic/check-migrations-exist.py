#!/usr/bin/env python3
"""GATE for rule: migrations-exist (Prisma).

The migration directory is fixed next to the schema: `<schema-dir>/migrations`.
There is no recursive fallback: a `migrations/` folder elsewhere is not audited and
does not satisfy the rule. It must hold at least one migration folder with a
`migration.sql`. If no `schema.prisma` exists the rule cannot be applied and FAILS.

- --action=audit : FAIL if no schema, or the schema's migrations folder is absent
  or has no migration.
- --action=create/fix : report the offenders; FAIL if none resolved.
"""

import argparse
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", "dist", ".git", ".next")


def schema_dirs(root: Path):
    out = []
    for schema in sorted(root.rglob("schema.prisma")):
        if any(part in SKIP_DIRS for part in schema.relative_to(root).parts):
            continue
        if schema.parent not in out:
            out.append(schema.parent)
    return out


def count_migrations(base: Path) -> int:
    if not base.is_dir():
        return 0
    return sum(1 for d in base.iterdir() if d.is_dir() and (d / "migration.sql").exists())


def main() -> int:
    ap = argparse.ArgumentParser(description="<schema-dir>/migrations exists with migration.sql")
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

    total, offenders = 0, []
    for schema_dir in schemas:
        base = schema_dir / "migrations"
        n = count_migrations(base)
        total += n
        if n == 0:
            offenders.append(base)
    if offenders:
        for base in offenders:
            print(f"FAIL: no prisma migration found under {base}")
        return 1
    print(f"PASS: {total} prisma migration(s) with migration.sql")
    return 0


if __name__ == "__main__":
    sys.exit(main())
