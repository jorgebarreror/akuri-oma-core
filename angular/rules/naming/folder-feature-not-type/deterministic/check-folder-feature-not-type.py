#!/usr/bin/env python3
"""GATE for rule: folder-feature-not-type (Angular).

A FEATURE folder is named by its feature, never by the file TYPE. Inside a slot folder
(`pages/`, `layouts/`, `modules/`, `components/`) the immediate child folder MUST NOT end
with a role suffix: -page | -layout | -section | -integrator | -component.

  layouts/main/          OK   (feature = main)
  layouts/main-layout/   FAIL (folder carries the type)

One thing in three flavors, over a target directory:
- --action=audit : FAIL on any offending folder; else PASS.
- --action=create: (nothing to create) reports the check as PASS.
- --action=fix   : print the offending folders and the suggested feature name.
"""

import argparse
import sys
from pathlib import Path

SLOTS = {"pages", "layouts", "modules", "components"}
ROLE_SUFFIXES = ("-page", "-layout", "-section", "-integrator", "-component")


def offenses(root: Path):
    out = []
    for p in sorted(root.rglob("*")):
        if not p.is_dir():
            continue
        if any(s in p.parts for s in ("node_modules", "dist", ".git")):
            continue
        if p.parent.name in SLOTS and p.name.endswith(ROLE_SUFFIXES):
            out.append(p)
    return out


def suggested(name: str) -> str:
    for suffix in ROLE_SUFFIXES:
        if name.endswith(suffix):
            return name[: -len(suffix)]
    return name


def main() -> int:
    ap = argparse.ArgumentParser(description="A feature folder is named by its feature, not by the file type.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenses(root)
    if args.action == "fix":
        for p in bad:
            print(f"FIX: {p} -> {suggested(p.name)}")
        return 0
    if args.action == "create":
        print("PASS: folder-feature-not-type (nothing to create)")
        return 0
    if bad:
        for p in bad:
            print(f"FAIL: folder carries the file type, not the feature: {p} (use {suggested(p.name)})")
        return 1
    print("PASS: every feature folder is named by its feature (no role-type suffix)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
