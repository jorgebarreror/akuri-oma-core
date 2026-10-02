#!/usr/bin/env python3
"""GATE for rule: mock-switch-isolated (Next.js).

The fake⇄real switch is owned ONLY by the data layer (`<page>.data.ts`), which offers the
SAME typed contract for both adapters. Sections and the page MUST NOT branch on the switch.

- --action=audit : FAIL if the switch appears outside the data layer, or if a data file
  switches to mock without a `<page>.mock.ts` sibling.
- --action=create/fix : report the offenders; FAIL if any remain.
"""
import argparse
import re
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", ".next", "dist", "build", ".git")
NEEDLE = re.compile(r"\buseMock\b|\bisMock\b")


def main() -> int:
    ap = argparse.ArgumentParser(description="The mock switch is isolated in the data layer.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    bad = []
    for p in list(root.rglob("*.ts")) + list(root.rglob("*.tsx")):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        if not NEEDLE.search(text):
            continue
        if p.name.endswith(".data.ts"):
            stem = p.name[: -len(".data.ts")]
            if not (p.parent / f"{stem}.mock.ts").exists():
                bad.append((p, "data file uses the mock switch but has no sibling <page>.mock.ts"))
        else:
            bad.append((p, "mock switch used outside the data layer"))
    if bad:
        for p, why in bad:
            print(f"FAIL: {why}: {p}")
        return 1
    print("PASS: the mock switch is isolated in the data layer (or unused)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
