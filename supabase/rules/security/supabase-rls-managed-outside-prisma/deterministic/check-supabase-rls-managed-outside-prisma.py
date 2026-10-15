#!/usr/bin/env python3
"""GATE for rule: supabase-rls-managed-outside-prisma (Supabase).

Row Level Security is expressed in SQL under `supabase/migrations/`, never in the
Prisma schema. An RLS keyword leaking into `schema.prisma` means the policy lives in
the wrong artifact and drifts from the SQL migration history.

- --action=audit : FAIL listing every `schema.prisma` that contains an RLS keyword.
- --action=create/fix : report the offenders; FAIL if any remain.
- No `schema.prisma` under the path, or no RLS keyword: PASS.
"""

import argparse
import re
import sys
from pathlib import Path

RLS = re.compile(
    r"ENABLE\s+ROW\s+LEVEL\s+SECURITY"
    r"|CREATE\s+POLICY"
    r"|ROW\s+LEVEL\s+SECURITY",
    re.IGNORECASE,
)
SKIP = ("node_modules", "dist", ".git", ".next", ".cache", "coverage")


def prisma_files(root: Path):
    return [p for p in root.rglob("schema.prisma") if not any(s in p.parts for s in SKIP)]


def main() -> int:
    ap = argparse.ArgumentParser(description="no Row Level Security keywords in schema.prisma")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    offenders = []
    for p in prisma_files(root):
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        if RLS.search(text):
            offenders.append(p)

    if offenders:
        for p in offenders:
            print(f"FAIL: Row Level Security keyword in schema.prisma {p}")
        print(f"FAIL: {len(offenders)} schema(s) express Row Level Security outside SQL")
        return 1
    print("PASS: no Row Level Security keyword in any schema.prisma")
    return 0


if __name__ == "__main__":
    sys.exit(main())
