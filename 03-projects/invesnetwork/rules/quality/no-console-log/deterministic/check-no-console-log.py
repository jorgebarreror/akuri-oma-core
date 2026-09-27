#!/usr/bin/env python3
"""GATE for rule: no-console-log (InvesNetwork project rule).

- --action=audit : FAIL if any *.ts (excluding *.spec.ts) contains console.log/console.debug.
- --action=create/fix : report the offending files (use the project logger instead); FAIL if any remain.
"""

import argparse
import sys
from pathlib import Path

SKIP_DIRS = {"node_modules", ".git", "dist", "build"}


def offenses(root: Path):
    out = []
    for p in root.rglob("*.ts"):
        if any(s in p.parts for s in SKIP_DIRS) or p.name.endswith(".spec.ts"):
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        if "console.log(" in text or "console.debug(" in text:
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="No console.log in InvesNetwork application code.")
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
            print(f"FAIL: console.log/debug: {p}")
        print("FAIL: use the project logger, not console.log")
        return 1
    print("PASS: no console.log/debug")
    return 0


if __name__ == "__main__":
    sys.exit(main())
