#!/usr/bin/env python3
"""GATE for rule: state-contract-required (Next.js).

A page that has a state hook (`use-<page>.ts`) MUST expose it through a typed contract
(`<page>.contract.ts`) — the seam between the logic layer and the visual layer. Where a
state hook exists, a sibling contract MUST exist.

- --action=audit : FAIL if any `use-*.ts` has no sibling `*.contract.ts`.
- --action=create/fix : report the offenders; FAIL if any remain.
"""
import argparse
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", ".next", "dist", "build", ".git")


def main() -> int:
    ap = argparse.ArgumentParser(description="A state hook requires a state contract.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    bad = []
    for p in root.rglob("use-*.ts"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        has_contract = any(p.parent.glob("*.contract.ts")) or any(p.parent.glob("*.contract.tsx"))
        if not has_contract:
            bad.append(p)
    if bad:
        for p in bad:
            print(f"FAIL: no state contract for {p} (add a sibling <page>.contract.ts)")
        return 1
    print("PASS: every state hook has a state contract (or none exists)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
