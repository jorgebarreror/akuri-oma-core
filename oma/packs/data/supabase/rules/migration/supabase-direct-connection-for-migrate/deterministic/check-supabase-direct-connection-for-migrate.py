#!/usr/bin/env python3
"""GATE for rule: supabase-direct-connection-for-migrate (Supabase).

Migrations must use the direct/session connection on port 5432. Supabase's
transaction pooler (port 6543) does not run DDL safely, so a pooler URL in a
migration or deploy context causes failures and silent drift.

- --action=audit : FAIL listing every migration/deploy context that references a
  Supabase pooler URL on `:6543`.
- --action=create/fix : report the offenders; FAIL if any remain.
- No offender: PASS.
"""

import argparse
import re
import sys
from pathlib import Path

POOLER = re.compile(
    r"postgres(?:ql)?://[^\s\"']*:6543"
    r"|pooler\.supabase\.com:6543"
    r"|supabase[^\s\"']*:6543",
    re.IGNORECASE,
)
SKIP_DIRS = ("node_modules", "dist", ".git", ".next", ".cache", "coverage")
SCAN_SUFFIX = (".sh", ".bash", ".zsh", ".yml", ".yaml", ".json", ".toml", ".mk")
SCAN_NAMES = ("Dockerfile", "dockerfile", "Makefile", "docker-compose.yml", "docker-compose.yaml")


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
    ap = argparse.ArgumentParser(description="no pooler URL (:6543) in migration/deploy contexts")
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
        if POOLER.search(text):
            offenders.append(p)

    if offenders:
        for p in offenders:
            print(f"FAIL: pooler URL on :6543 in migration/deploy context {p}")
        print(f"FAIL: {len(offenders)} file(s) reference the transaction pooler (:6543)")
        return 1
    print("PASS: no migration/deploy context references a pooler URL on :6543")
    return 0


if __name__ == "__main__":
    sys.exit(main())
