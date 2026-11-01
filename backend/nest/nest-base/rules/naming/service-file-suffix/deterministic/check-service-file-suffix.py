#!/usr/bin/env python3
"""GATE for rule: service-file-suffix (NestJS).

A class whose name ends in `Service` MUST live in a `*.service.ts` file. One thing in
three flavors.
"""

import argparse
import re
import sys
from pathlib import Path

SERVICE = re.compile(r"^\s*(?:export\s+)?(?:default\s+)?(?:abstract\s+)?class\s+(\w+Service)\b", re.MULTILINE)

# Same scope as its sibling gates: application source, not tooling or templates.
SKIP_DIRS = (
    "node_modules", "dist", "build", "coverage", ".git",
    "tools", "scripts", ".agent", "test-e2e",
)
SKIP_SUFFIXES = (".spec.ts", ".test.ts", ".d.ts", ".template.ts")


def offenses(root: Path):
    out = []
    for p in root.rglob("*.ts"):
        if any(s in p.parts for s in SKIP_DIRS) or p.name.endswith(SKIP_SUFFIXES):
            continue
        if SERVICE.search(p.read_text(encoding="utf-8", errors="ignore")) and not p.name.endswith(".service.ts"):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Service file suffix (NestJS).")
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
            print(f"FAIL: a *Service class lives outside *.service.ts: {p}")
        return 1
    print("PASS: *Service classes use the .service.ts suffix")
    return 0


if __name__ == "__main__":
    sys.exit(main())
