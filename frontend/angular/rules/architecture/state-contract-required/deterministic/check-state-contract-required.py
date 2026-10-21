#!/usr/bin/env python3
"""GATE for rule: state-contract-required (Angular).

A page that has a state service MUST expose it through a typed state CONTRACT — the seam
between the logic layer and the visual layer. Where `<page>.state.service.ts` exists, a
sibling `business/contracts/<page>.state.contract.ts` MUST exist.

- --action=audit : FAIL if any *.state.service.ts has no sibling *.state.contract.ts.
- --action=create/fix : report the offenders (a human adds the contract); FAIL if any remain.
"""

import argparse
import sys
from pathlib import Path

SUFFIX = ".state.service.ts"
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def offenders(root: Path):
    out = []
    for p in root.rglob(f"*{SUFFIX}"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        stem = p.name[: -len(SUFFIX)]
        contract = p.parent.parent / "contracts" / f"{stem}.state.contract.ts"
        if not contract.exists():
            out.append((p, contract))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="A state service requires a state contract.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenders(root)
    if bad:
        for p, c in bad:
            print(f"FAIL: no state contract for {p} (expected {c})")
        return 1
    print("PASS: every state service has its state contract")
    return 0


if __name__ == "__main__":
    sys.exit(main())
