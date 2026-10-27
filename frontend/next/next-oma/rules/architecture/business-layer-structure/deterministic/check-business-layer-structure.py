#!/usr/bin/env python3
"""GATE for rule: business-layer-structure (Next.js).

The page's logic lives in canonical files: `<page>.data.ts` (sole backend contact),
`<page>.contract.ts` (state seam) and `<page>.mock.ts` (fake data). A logic file that is
present MUST use the canonical suffix. It does not require a data layer to exist.

- --action=audit : FAIL on any logic file outside a canonical suffix.
- --action=create/fix : report the offenders; FAIL if any remain.
"""
import argparse
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", ".next", "dist", "build", ".git")
CANON = (".data.ts", ".contract.ts", ".mock.ts")
SIGNS = (".data", ".contract", ".mock")


def main() -> int:
    ap = argparse.ArgumentParser(description="Next.js logic files use canonical suffixes.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    bad = []
    for p in root.rglob("*.ts"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        if p.name.endswith(".d.ts"):
            continue
        if any(sign in p.name for sign in SIGNS) and not p.name.endswith(CANON):
            bad.append(p)
    if bad:
        for p in bad:
            print(f"FAIL: logic file outside a canonical suffix {CANON}: {p}")
        return 1
    print("PASS: the logic files use canonical suffixes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
