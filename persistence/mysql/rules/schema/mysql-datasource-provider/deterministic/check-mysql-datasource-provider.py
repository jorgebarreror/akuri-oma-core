#!/usr/bin/env python3
"""GATE for rule: mysql-datasource-provider (MySQL).

Every Prisma `datasource` block must declare `provider = "mysql"`. A datasource that
names another provider belongs to a different database PRODUCT and must not pass under
this pack.

- --action=audit : FAIL if a datasource declares a provider other than `mysql`.
- --action=create/fix : report the offenders (a human fixes the provider); FAIL if any remain.
- No `schema.prisma` under the path : PASS (not applicable).
"""

import argparse
import re
import sys
from pathlib import Path

BLOCK = re.compile(r"datasource\s+\w+\s*\{([^}]*)\}", re.DOTALL)
PROVIDER = re.compile(r"provider\s*=\s*\"([^\"]+)\"")
SKIP = ("node_modules", "dist", ".git", ".neon")


def prisma_files(root: Path):
    return [p for p in root.rglob("schema.prisma") if not any(s in p.parts for s in SKIP)]


def offenses(root: Path):
    out = []
    for p in prisma_files(root):
        text = p.read_text(encoding="utf-8", errors="ignore")
        for m in BLOCK.finditer(text):
            pm = PROVIDER.search(m.group(1))
            provider = pm.group(1).strip() if pm else "<none>"
            if provider != "mysql":
                out.append((p, provider))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description='Every Prisma datasource declares provider = "mysql".')
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    if not prisma_files(root):
        print("PASS: no schema.prisma found (not applicable)")
        return 0

    bad = offenses(root)
    if bad:
        for p, provider in bad:
            print(f'FAIL: datasource provider is {provider!r} (expected "mysql") in {p}')
        print(f'FAIL: {len(bad)} datasource(s) not using provider "mysql"')
        return 1
    print('PASS: every Prisma datasource declares provider = "mysql"')
    return 0


if __name__ == "__main__":
    sys.exit(main())
