#!/usr/bin/env python3
"""GATE for rule: component-file-suffix (Angular).

A file that declares an Angular component (`@Component(`) MUST be named
`*.component.ts`. One thing in three flavors.
"""

import argparse
import re
import sys
from pathlib import Path

COMPONENT = re.compile(r"@Component\s*\(")

# The TYPE must stay in the name: DS components + the OMA role suffixes.
TYPE_SUFFIXES = (".component.ts", ".page.ts", ".layout.ts", ".section.ts", ".integrator.ts", ".container.ts")

# Angular 20+ CLI names the root bootstrap component `app.ts` (no type suffix) — allowed.
ALLOW = {"app.ts"}


def offenses(root: Path):
    out = []
    for p in root.rglob("*.ts"):
        if any(s in p.parts for s in ("node_modules", "dist")):
            continue
        if p.name in ALLOW or p.name.endswith((".spec.ts", ".test.ts", ".d.ts")):
            continue
        if COMPONENT.search(p.read_text(encoding="utf-8", errors="ignore")) and not p.name.endswith(TYPE_SUFFIXES):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Angular component files end with .component.ts.")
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
            print(f"FAIL: @Component without a TYPE suffix in the name: {p}")
        return 1
    print("PASS: every @Component file carries its type suffix (.component/.page/.layout/.section/.integrator/.container)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
