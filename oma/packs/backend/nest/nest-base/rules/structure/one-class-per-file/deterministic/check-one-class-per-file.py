#!/usr/bin/env python3
"""GATE for rule: one-class-per-file (NestJS).

- --action=audit : FAIL if any source *.ts declares more than one class.
- --action=create/fix : report the offending files (a human splits the file); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

CLASS = re.compile(r"^\s*(?:export\s+)?(?:default\s+)?(?:abstract\s+)?class\s+\w+", re.MULTILINE)
SKIP = ("node_modules", ".spec.ts", ".test.ts", ".d.ts", ".dto.ts", "dist")
# Same scope as its sibling gates: application source, not tooling or templates.
SKIP_DIRS = (
    "node_modules", "dist", "build", "coverage", ".git",
    "tools", "scripts", ".agent", "test-e2e",
)


def offenses(root: Path):
    out = []
    for p in root.rglob("*.ts"):
        if any(s in p.parts for s in SKIP_DIRS) or p.name.endswith(SKIP[1:]) or p.name.endswith(".template.ts"):
            continue
        if len(CLASS.findall(p.read_text(encoding="utf-8", errors="ignore"))) > 1:
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="One class per file (NestJS).")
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
            print(f"FAIL: more than one class in file: {p}")
        return 1
    print("PASS: one class per file")
    return 0


if __name__ == "__main__":
    sys.exit(main())
