#!/usr/bin/env python3
"""GATE for rule: use-case-organization (NestJS).

A use case file MUST NOT sit directly in the `application/use-cases/` root: it belongs under
`core/` | `lifecycle/` | `operation/` (nest-oma module.md 3.6, tool check-no-loose-use-cases).

- --action=audit       : FAIL on any loose *.use-case.ts under a module's use-cases root.
- --action=create/fix  : report the offending files; FAIL if any remain.
"""

import argparse
import sys
from pathlib import Path

SKIP = {"node_modules", "dist", "coverage", "build", ".git"}
# Infrastructure modules (shared/seed, core/shared, common/...) are not feature modules.
INFRA = {"shared", "core", "common"}
CASE_SUFFIX = ".use-case.ts"


def use_cases_roots(root: Path):
    """Every <module>/application/use-cases directory under the repo."""
    for path in root.rglob("application/use-cases"):
        if any(part in SKIP for part in path.parts):
            continue
        if INFRA & set(path.parts):
            continue
        if path.is_dir():
            yield path


def offenses(root: Path):
    out = []
    for use_cases in use_cases_roots(root):
        for entry in sorted(use_cases.iterdir()):
            if entry.is_file() and entry.name.endswith(CASE_SUFFIX):
                out.append(entry)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Use cases are grouped under core/ | lifecycle/ | operation/ (NestJS)."
    )
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"BLOCKED: path not found: {root}")
        return 2

    found = offenses(root)
    if not found:
        print("PASS: no use case sits loose in application/use-cases/.")
        return 0

    print(f"FAIL: {len(found)} loose use case(s) in an application/use-cases/ root.")
    for path in found:
        print(f"FAIL: move under core/ | lifecycle/ | operation/ -> {path}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
