#!/usr/bin/env python3
"""GATE for rule: logic-no-design-import (Next.js).

The LOGIC layer (`<page>.data.ts` / `<page>.contract.ts` / `<page>.mock.ts`) MUST NOT
import the visual/design layer (`shared/design`, `shared/ux`, or a design/ux path).
Logic knows state, data and models, never design-system or UI modules.

- --action=audit : FAIL if any logic file imports a design/UI module.
- --action=create/fix : report the offenders; FAIL if any remain.
"""
import argparse
import re
import sys
from pathlib import Path

IMPORT = re.compile(r"""(?:from|import)\s*\(?\s*['"]([^'"]+)['"]""")
DESIGN = re.compile(r"(shared/design|shared/ux|(^|[/@.\-])design([/.\-]|$)|(^|[/@.\-])ux([/.\-]|$))")
SKIP_DIRS = ("node_modules", ".next", "dist", "build", ".git")
LOGIC_SUFFIX = (".data.ts", ".contract.ts", ".mock.ts")


def main() -> int:
    ap = argparse.ArgumentParser(description="The logic layer must not import the design layer.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    bad = []
    for p in root.rglob("*.ts"):
        if not p.is_file() or not p.name.endswith(LOGIC_SUFFIX):
            continue
        if any(s in p.parts for s in SKIP_DIRS):
            continue
        for m in IMPORT.finditer(p.read_text(encoding="utf-8", errors="ignore")):
            if DESIGN.search(m.group(1)):
                bad.append((p, m.group(1)))
                break
    if bad:
        for p, spec in bad:
            print(f"FAIL: logic layer imports design '{spec}': {p}")
        return 1
    print("PASS: the logic layer does not import the design layer")
    return 0


if __name__ == "__main__":
    sys.exit(main())
