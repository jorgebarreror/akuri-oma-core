#!/usr/bin/env python3
"""GATE for rule: supabase-datasource-provider (Supabase).

In a Supabase repository the Prisma datasource must declare
`provider = "postgresql"`: Supabase is Postgres. A different (or absent) provider
means the schema of record does not target the Supabase product.

- --action=audit : FAIL listing every datasource whose provider is absent or not
  `postgresql`.
- --action=create/fix : report the offenders (a human edits the provider); FAIL if any
  remain.
- No `schema.prisma` under the path: PASS (rule not applicable).
"""

import argparse
import re
import sys
from pathlib import Path

DATASOURCE = re.compile(r"^\s*datasource\s+(\w+)\s*\{", re.MULTILINE)
PROVIDER = re.compile(r'^\s*provider\s*=\s*"([^"]+)"', re.MULTILINE)
SKIP = ("node_modules", "dist", ".git", ".next", ".cache", "coverage")


def prisma_files(root: Path):
    return [p for p in root.rglob("schema.prisma") if not any(s in p.parts for s in SKIP)]


def block(text: str, open_idx: int):
    """Return the datasource body between the brace at open_idx and its matching close."""
    depth, j = 0, open_idx
    while j < len(text):
        if text[j] == "{":
            depth += 1
        elif text[j] == "}":
            depth -= 1
            if depth == 0:
                return text[open_idx + 1 : j]
        j += 1
    return text[open_idx:]


def offenses(root: Path):
    out = []
    for p in prisma_files(root):
        text = p.read_text(encoding="utf-8", errors="ignore")
        for m in DATASOURCE.finditer(text):
            name = m.group(1)
            body = block(text, m.end() - 1)
            pm = PROVIDER.search(body)
            if not pm or pm.group(1) != "postgresql":
                out.append((p, name, pm.group(1) if pm else "none"))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description='Every Prisma datasource declares provider = "postgresql".')
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    if not prisma_files(root):
        print(f"PASS: no schema.prisma found under {args.path} (not applicable)")
        return 0

    bad = offenses(root)
    if bad:
        for p, name, seen in bad:
            print(f'FAIL: datasource {name} provider is "{seen}", expected "postgresql" in {p}')
        print(f"FAIL: {len(bad)} datasource(s) not targeting postgresql")
        return 1
    print('PASS: every Prisma datasource declares provider = "postgresql"')
    return 0


if __name__ == "__main__":
    sys.exit(main())
