#!/usr/bin/env python3
"""GATE for rule: mariadb-datasource-provider (MariaDB).

Prisma ships NO `mariadb` provider: a Prisma schema that targets MariaDB MUST declare
`provider = "mysql"` in its `datasource` block. Any other datasource provider fails.

- --action=audit : FAIL if a schema.prisma datasource provider is not "mysql".
- --action=create/fix : report the offenders (a human sets the provider); FAIL if any remain.
- No schema.prisma found : PASS (rule not applicable).
"""

import argparse
import re
import sys
from pathlib import Path

DATASOURCE = re.compile(r"^\s*datasource\s+\w+\s*\{", re.MULTILINE)
PROVIDER = re.compile(r'provider\s*=\s*"([^"]+)"')
SKIP_DIRS = ("node_modules", "dist", ".git", "coverage")


def prisma_files(root: Path):
    return [p for p in root.rglob("schema.prisma") if not any(s in p.parts for s in SKIP_DIRS)]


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


def datasource_providers(text: str):
    out = []
    for m in DATASOURCE.finditer(text):
        body = block(text, m.end() - 1)
        out.extend(PROVIDER.findall(body))
    return out


def offenses(root: Path):
    out = []
    for p in prisma_files(root):
        text = p.read_text(encoding="utf-8", errors="ignore")
        providers = datasource_providers(text)
        if "mysql" not in providers:
            out.append((p, providers or ["<none>"]))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description='A MariaDB Prisma datasource declares provider = "mysql".')
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    if not prisma_files(root):
        print("PASS: no schema.prisma found; rule not applicable")
        return 0

    bad = offenses(root)
    if bad:
        for p, providers in bad:
            print(f'FAIL: datasource provider is {providers!r}, expected "mysql" in {p}')
        print(f"FAIL: {len(bad)} schema(s) without a mysql datasource provider")
        return 1
    print('PASS: every MariaDB Prisma datasource declares provider = "mysql"')
    return 0


if __name__ == "__main__":
    sys.exit(main())
