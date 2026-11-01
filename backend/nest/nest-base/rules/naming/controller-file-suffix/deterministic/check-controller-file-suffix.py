#!/usr/bin/env python3
"""GATE for rule: controller-file-suffix (NestJS).

A file that declares a NestJS controller (`@Controller(`) MUST be named
`*.controller.ts`. One thing in three flavors.
"""

import argparse
import re
import sys
from pathlib import Path

CONTROLLER = re.compile(r"@Controller\s*\(")

# A controller is a DECLARATION in application source. Tooling directories hold code
# generators whose template strings mention `@Controller(`, and a `*.template.ts` file
# is not a declaration: auditing them produced false positives.
SKIP_DIRS = (
    "node_modules", "dist", "build", "coverage", ".git",
    "tools", "scripts", ".agent", "test-e2e",
)
SKIP_SUFFIXES = (".template.ts",)


def offenses(root: Path):
    out = []
    for p in root.rglob("*.ts"):
        if any(s in p.parts for s in SKIP_DIRS) or p.name.endswith(SKIP_SUFFIXES):
            continue
        if CONTROLLER.search(p.read_text(encoding="utf-8", errors="ignore")) and not p.name.endswith(".controller.ts"):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="NestJS controller files end with .controller.ts.")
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
            print(f"FAIL: @Controller in a non-.controller.ts file: {p}")
        return 1
    print("PASS: controller files end with .controller.ts")
    return 0


if __name__ == "__main__":
    sys.exit(main())
