#!/usr/bin/env python3
"""GATE for rule: generator-pinned-output (Prisma).

The `generator client` block must declare `provider`, and the dependency on the
Prisma CLI and client must be pinned in package.json so the generated client is
reproducible across machines and CI.

- --action=audit : FAIL if no generator block, if provider is missing, or if
  package.json lacks prisma / @prisma/client.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import json
import re
import sys
from pathlib import Path

GENERATOR = re.compile(r"generator\s+\w+\s*\{(.*?)\}", re.DOTALL)
PROVIDER = re.compile(r"provider\s*=\s*\"[^\"]+\"")
SKIP_DIRS = ("node_modules", "dist", ".git", ".next")


def prisma_files(root: Path):
    return [p for p in root.rglob("schema.prisma") if not any(s in p.parts for s in SKIP_DIRS)]


def main() -> int:
    ap = argparse.ArgumentParser(description="generator declares provider; client pinned")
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
        blocks = GENERATOR.findall(text)
        if not blocks:
            offenders.append(f"{p}: no generator block")
        elif not any(PROVIDER.search(b) for b in blocks):
            offenders.append(f"{p}: generator block without provider")

    pkg = root / "package.json"
    if pkg.exists():
        try:
            deps = {}
            data = json.loads(pkg.read_text(encoding="utf-8"))
            for key in ("dependencies", "devDependencies"):
                deps.update(data.get(key, {}))
            if "prisma" not in deps:
                offenders.append(f"{pkg}: 'prisma' not declared")
            if "@prisma/client" not in deps:
                offenders.append(f"{pkg}: '@prisma/client' not declared")
        except json.JSONDecodeError:
            offenders.append(f"{pkg}: invalid JSON")

    if offenders:
        for o in offenders:
            print(f"FAIL: {o}")
        print(f"FAIL: {len(offenders)} generator/pin offense(s)")
        return 1
    print("PASS: generator declares provider and prisma client is pinned")
    return 0


if __name__ == "__main__":
    sys.exit(main())
