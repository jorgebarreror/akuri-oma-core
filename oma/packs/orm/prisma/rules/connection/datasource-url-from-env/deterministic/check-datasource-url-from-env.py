#!/usr/bin/env python3
"""GATE for rule: datasource-url-from-env (Prisma).

Every `datasource` block must set `url = env("...")`. A scheme literal
(postgres://, postgresql://, mysql://, mariadb://) hardcoded in schema.prisma is a
secret-leak and environment coupling.

- --action=audit : FAIL if a datasource has no env(...) url, or embeds a literal URL.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

DATASOURCE = re.compile(r"datasource\s+\w+\s*\{(.*?)\}", re.DOTALL)
ENV_URL = re.compile(r"url\s*=\s*env\s*\(\s*\"[^\"]+\"\s*\)")
LITERAL_URL = re.compile(r"(?:postgres|postgresql|mysql|mariadb|sqlserver|mongodb|sqlite)://[^\s\"]+")
SCHEME = re.compile(r"url\s*=\s*\"[^\"]*(?:postgres|postgresql|mysql|mariadb)[^\"]*\"")
SKIP_DIRS = ("node_modules", "dist", ".git", ".next")


def prisma_files(root: Path):
    return [p for p in root.rglob("schema.prisma") if not any(s in p.parts for s in SKIP_DIRS)]


def main() -> int:
    ap = argparse.ArgumentParser(description="datasource url comes from env(...)")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    files = prisma_files(root)
    if not files:
        print(f"FAIL: no schema.prisma found under {args.path}")
        return 1

    offenders = []
    for p in files:
        text = p.read_text(encoding="utf-8", errors="ignore")
        for block in DATASOURCE.findall(text):
            if not ENV_URL.search(block):
                offenders.append(f"{p}: datasource has no url = env(...)")
            if SCHEME.search(block) or LITERAL_URL.search(block):
                offenders.append(f"{p}: datasource embeds a literal URL")

    if offenders:
        for o in offenders:
            print(f"FAIL: {o}")
        print(f"FAIL: {len(offenders)} datasource url offense(s)")
        return 1
    print("PASS: datasource url comes from env(...)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
