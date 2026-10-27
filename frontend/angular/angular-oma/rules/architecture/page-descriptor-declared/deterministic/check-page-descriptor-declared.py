#!/usr/bin/env python3
"""GATE for rule: page-descriptor-declared (Angular).

Every page MUST declare its single descriptor by calling `pageMetadata.set({...})` in the
page orchestrator. The descriptor is the bridge between the logic layer and the visual
layer, and the source of truth for audit (declared = built), SEO / AI-SEO and the in-app
agent.

- --action=audit : FAIL on any *.page.ts without a `pageMetadata.set(` declaration.
- --action=create/fix : report the offenders (a human adds the descriptor); FAIL if any remain.
"""

import argparse
import sys
from pathlib import Path

NEEDLE = "pageMetadata.set("
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def offenders(root: Path):
    out = []
    for p in root.rglob("*.page.ts"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        if NEEDLE not in p.read_text(encoding="utf-8", errors="ignore"):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Every page declares its descriptor.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenders(root)
    if bad:
        for p in bad:
            print(f"FAIL: page without a pageMetadata descriptor: {p}")
        return 1
    print("PASS: every page declares its descriptor")
    return 0


if __name__ == "__main__":
    sys.exit(main())
