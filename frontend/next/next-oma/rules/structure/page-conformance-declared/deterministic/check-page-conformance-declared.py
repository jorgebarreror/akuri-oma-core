#!/usr/bin/env python3
"""GATE for rule: page-conformance-declared (Next.js structural norm).

The page is audited the SAME WAY it was declared (declare, don't infer): the gate reads
the `@akuri-page` marker and checks the BUILT structure against it.

Declared level → required / forbidden structure:

  view: VL1 → single file: NO `sections/` folder
        VL2 → `sections/` with >= 1 component
        VL3 → `variants/` with >= 1 component (per-size)
        VL4 → `config/` present (config/data-driven)
  function: FL0 → NO `use-*.ts` state hook
            FL1..FL4 → a `<page>.data.ts` data layer MUST exist

- --action=audit : FAIL on any mismatch between the declaration and the built page.
- --action=create/fix : report the mismatches; FAIL if any remain.
"""
import argparse
import re
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", ".next", "dist", "build", ".git")
MARKER = "@akuri-page"
LINE = re.compile(r"@akuri-page\b(.*)")
KV = re.compile(r"([a-zA-Z]+)\s*=\s*(\"[^\"]*\"|'[^']*'|\S+)")


def parse_declaration(root: Path):
    for p in root.rglob("page.tsx"):
        if any(s in p.parts for s in SKIP_DIRS):
            continue
        for raw in p.read_text(encoding="utf-8", errors="ignore").splitlines():
            if MARKER in raw:
                decl = {k.lower(): v.strip("\"'") for k, v in KV.findall(raw[raw.index(MARKER) + len(MARKER):])}
                return p.parent, decl
    return root, None


def level(value, prefix):
    m = re.search(rf"{prefix}(\d)", value or "")
    return int(m.group(1)) if m else None


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit the built page against its @akuri-page declaration.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    page_dir, decl = parse_declaration(root)
    if decl is None:
        print("PASS: no @akuri-page declaration (nothing to conform)")
        return 0

    view = level(decl.get("view", ""), "VL")
    func = level(decl.get("function", ""), "FL")
    failures = []

    sections = page_dir / "sections"
    variants = page_dir / "variants"
    config = page_dir / "config"

    def tsx_in(d: Path):
        return d.is_dir() and any(d.glob("*.tsx"))

    if view == 1 and sections.is_dir():
        failures.append("view VL1 forbids a sections/ folder (single file)")
    if view == 2 and not tsx_in(sections):
        failures.append("view VL2 requires sections/ with at least one component")
    if view == 3 and not tsx_in(variants):
        failures.append("view VL3 requires variants/ with at least one component")
    if view == 4 and not config.is_dir():
        failures.append("view VL4 requires a config/ folder")

    has_hook = any(page_dir.glob("use-*.ts"))
    has_data = any(page_dir.glob("*.data.ts")) or any(page_dir.glob("*.data.tsx"))
    if func == 0 and has_hook:
        failures.append("function FL0 forbids a use-*.ts state hook")
    if func is not None and func >= 1 and not has_data:
        failures.append("function FL1+ requires a <page>.data.ts data layer")

    if failures:
        for f in failures:
            print(f"FAIL: page-conformance-declared: {f}")
        return 1
    print("PASS: the built page matches its declaration")
    return 0


if __name__ == "__main__":
    sys.exit(main())
