#!/usr/bin/env python3
"""GATE for rule: logic-no-design-import (Angular).

The LOGIC layer (files under a `business/` folder) MUST NOT import the visual/design
layer. Logic and design are decoupled: the business layer knows state, data and models,
never design-system or UI modules.

- --action=audit : FAIL if any business/**/*.ts imports a design/UI module.
- --action=create/fix : report the offending files (a human removes the import); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

IMPORT = re.compile(r"""(?:from|import)\s*\(?\s*['"]([^'"]+)['"]""")
DESIGN = re.compile(r"(^|[/@.\-])design([/.\-]|$)")
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def business_files(root: Path):
    return [p for p in root.rglob("*.ts")
            if p.is_file() and "business" in p.parts and not any(s in p.parts for s in SKIP_DIRS)]


def offenses(root: Path):
    out = []
    for p in business_files(root):
        text = p.read_text(encoding="utf-8", errors="ignore")
        for m in IMPORT.finditer(text):
            spec = m.group(1)
            if DESIGN.search(spec):
                out.append((p, spec))
                break
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Logic layer must not import the design layer.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenses(root)
    if bad:
        for p, spec in bad:
            print(f"FAIL: business layer imports design '{spec}': {p}")
        return 1
    print("PASS: the logic layer does not import the design layer")
    return 0


if __name__ == "__main__":
    sys.exit(main())
