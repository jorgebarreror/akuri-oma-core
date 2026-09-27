#!/usr/bin/env python3
"""GATE for rule: domain-pure (NestJS).

Files under a `domain/` folder MUST NOT import framework/infrastructure packages
(@nestjs, typeorm, prisma, express, firebase...): the domain is pure.

- --action=audit : FAIL on any such import under a domain/ path.
- --action=create/fix : report the offending files; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

FRAMEWORK = re.compile(
    r"""from\s+['"](@nestjs|typeorm|@prisma|prisma|express|firebase-admin|firebase|@google-cloud)"""
)


def offenses(root: Path):
    out = []
    for p in root.rglob("*.ts"):
        if any(s in p.parts for s in ("node_modules", "dist")):
            continue
        if "/domain/" not in str(p).replace("\\", "/"):
            continue
        if FRAMEWORK.search(p.read_text(encoding="utf-8", errors="ignore")):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="The domain layer is pure (NestJS).")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenses(root)
    if bad:
        for p in bad:
            print(f"FAIL: framework import in domain: {p}")
        return 1
    print("PASS: the domain is pure")
    return 0


if __name__ == "__main__":
    sys.exit(main())
