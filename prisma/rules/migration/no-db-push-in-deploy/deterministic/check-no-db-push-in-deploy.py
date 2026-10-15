#!/usr/bin/env python3
"""GATE for rule: no-db-push-in-deploy (Prisma).

`prisma db push` must never appear in a deploy context: it mutates the database
without writing a versioned migration, leaving no history and causing silent drift.
Deploy applies `prisma migrate deploy`. Deploy contexts are Dockerfiles, CI configs,
compose files, Makefiles and shell scripts (a dev-only npm script is not a deploy
context and is not flagged); comment lines are ignored.

- --action=audit : FAIL listing every deploy file that contains `prisma db push`.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

PUSH = re.compile(r"prisma\s+db\s+push")
SKIP_DIRS = ("node_modules", "dist", ".git", ".next", ".cache", "coverage")
SCAN_SUFFIX = (".sh", ".bash", ".yml", ".yaml", ".mk")
SCAN_NAMES = ("Dockerfile", "dockerfile", "Makefile")


def candidate_files(root: Path):
    out = []
    for p in root.rglob("*"):
        if any(s in p.parts for s in SKIP_DIRS):
            continue
        if not p.is_file():
            continue
        if p.name.startswith("Dockerfile") or p.name in SCAN_NAMES or p.suffix in SCAN_SUFFIX:
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="no 'prisma db push' in deploy contexts")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    offenders = []
    for p in candidate_files(root):
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        for line in text.splitlines():
            stripped = line.lstrip()
            if stripped.startswith("#") or stripped.startswith("//"):
                continue
            if PUSH.search(line):
                offenders.append(p)
                break

    if offenders:
        for p in offenders:
            print(f"FAIL: 'prisma db push' in deploy context {p}")
        print(f"FAIL: {len(offenders)} file(s) use db push")
        return 1
    print("PASS: no 'prisma db push' in deploy contexts")
    return 0


if __name__ == "__main__":
    sys.exit(main())
