#!/usr/bin/env python3
"""GATE for rule: mock-switch-isolated (Angular).

The fake-data switch (real ⇄ mock) is owned ONLY by the data layer: it lives in
`business/data/*.data.service.ts`, which offers the SAME typed contract for both
adapters (real api-sdk and `*.mock.data.ts`). State, sections, integrators and the page
MUST NOT branch on the mock switch, so the look & feel can be tested with fake data
without touching logic or UI.

- --action=audit : FAIL if the mock switch appears outside the data layer, or if a data
  service switches to mock without a `*.mock.data.ts` sibling.
- --action=create/fix : report the offenders (a human isolates the switch); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

NEEDLE = re.compile(r"\bisMock(?:Data)?\b|\buseMock\b")
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def in_scope(p: Path) -> bool:
    if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
        return False
    if p.name.endswith(".data.service.ts"):
        return False
    return ("business" in p.parts or "sections" in p.parts
            or "integrators" in p.parts or p.name.endswith(".page.ts"))


def offenses(root: Path):
    out = []
    for p in root.rglob("*.ts"):
        if in_scope(p) and NEEDLE.search(p.read_text(encoding="utf-8", errors="ignore")):
            out.append((p, "mock switch used outside the data layer"))
    for p in root.rglob("*.data.service.ts"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        if NEEDLE.search(p.read_text(encoding="utf-8", errors="ignore")):
            stem = p.name[: -len(".data.service.ts")]
            if not (p.parent / f"{stem}.mock.data.ts").exists():
                out.append((p, "data service uses the mock switch but has no *.mock.data.ts sibling"))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Mock switch is isolated to the data layer.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenses(root)
    if bad:
        for p, why in bad:
            print(f"FAIL: {why}: {p}")
        return 1
    print("PASS: the mock switch is isolated to the data layer")
    return 0


if __name__ == "__main__":
    sys.exit(main())
