#!/usr/bin/env python3
"""GATE for rule: postgres-datasource-provider (Postgres).

Every `datasource` block in a Prisma schema must declare `provider = "postgresql"`,
binding the schema of record to the PostgreSQL product.

- --action=audit : FAIL if any datasource declares no provider or a provider other
  than `postgresql`.
- --action=create/fix : report the offenders (a human fixes the provider); FAIL if any
  remain.
- When no `schema.prisma` exists the rule is not applicable and PASSES.
"""

import argparse
import re
import sys
from pathlib import Path

DATASOURCE = re.compile(r"^\s*datasource\s+\w+\s*\{", re.MULTILINE)
PROVIDER = re.compile(r'provider\s*=\s*"([^"]*)"')
SKIP = ("node_modules", "dist", ".git", ".neon")


def prisma_files(root: Path):
    return [p for p in root.rglob("schema.prisma") if not any(s in p.parts for s in SKIP)]


def block(text: str, open_idx: int):
    """Return the block body between the brace at open_idx and its matching close."""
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
            body = block(text, m.end() - 1)
            prov = PROVIDER.search(body)
            if not prov or prov.group(1) != "postgresql":
                out.append((p, prov.group(1) if prov else None))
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
        print("PASS: no schema.prisma found; postgres-datasource-provider not applicable")
        return 0

    bad = offenses(root)
    if bad:
        for p, prov in bad:
            shown = prov if prov else "<none>"
            print(f'FAIL: datasource provider is {shown!r}, expected "postgresql" in {p}')
        print(f"FAIL: {len(bad)} datasource block(s) not bound to postgresql")
        return 1
    print('PASS: every Prisma datasource declares provider = "postgresql"')
    return 0


if __name__ == "__main__":
    sys.exit(main())
