#!/usr/bin/env python3
"""GATE for rule: postgres-direct-url-for-migrate (Postgres).

When a pooled connection is used (a pgbouncer or connection-pooler hint), the Prisma
schema must declare `directUrl = env("DIRECT_URL")` so migrations bypass the pooler.

- --action=audit : FAIL when a pooler hint is present but no `schema.prisma` declares a
  `directUrl`.
- --action=create/fix : report the offenders (a human adds the directUrl); FAIL if any.
- When no pooler hint is detected the rule is not applicable and PASSES.
"""

import argparse
import re
import sys
from pathlib import Path

POOLER = re.compile(r"pgbouncer|connection-?pooler|\bpooler\b", re.IGNORECASE)
DIRECT = re.compile(r'directUrl\s*=\s*env\(\s*["\']DIRECT_URL["\']\s*\)')
SKIP = ("node_modules", "dist", ".git", ".neon", "coverage")
SKIP_DIRS = ("node_modules", "dist", ".git", ".neon", "coverage")
SOURCE_EXTS = (".ts", ".js", ".mjs", ".cjs", ".py")


def candidate_files(root: Path):
    out = []
    for p in root.rglob("*"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        if p.name == ".env.example":
            continue
        if p.suffix in SOURCE_EXTS or p.name == "schema.prisma" or p.name.startswith(".env"):
            out.append(p)
    return out


def prisma_files(root: Path):
    return [p for p in root.rglob("schema.prisma") if not any(s in p.parts for s in SKIP)]


def read(p: Path) -> str:
    try:
        return p.read_text(encoding="utf-8", errors="ignore")
    except OSError:
        return ""


def main() -> int:
    ap = argparse.ArgumentParser(description="pooled connections declare a directUrl for migrations")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    pooled = []
    for p in candidate_files(root):
        m = POOLER.search(read(p))
        if m:
            pooled.append((p, m.group(0)))
    if not pooled:
        print("PASS: no pooled connection detected; postgres-direct-url-for-migrate not applicable")
        return 0

    schemas = prisma_files(root)
    if any(DIRECT.search(read(p)) for p in schemas):
        print('PASS: pooled connection declares directUrl = env("DIRECT_URL")')
        return 0

    for p, hit in pooled:
        print(f"FAIL: pooled connection hint {hit!r} in {p}")
    print('FAIL: pooled connection present but no schema.prisma declares directUrl = env("DIRECT_URL")')
    return 1


if __name__ == "__main__":
    sys.exit(main())
