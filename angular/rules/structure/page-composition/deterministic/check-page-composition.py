#!/usr/bin/env python3
"""GATE for rule: page-composition (Angular / Akuri-OMA structural norm).

A page composes as `page → area(header|body) → row|section`:
  - the page root is exactly ONE `kind="page"` container (never nested);
  - the page carries at least one ROLE area (`header` / `body`, or a `*-header` /
    `*-body` suffix).

- --action=audit : FAIL when the root is not `kind="page"`, when a `page` is nested,
  or when no role area is present.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

CONTAINER = re.compile(r"""<ds-container\b[^>]*?kind=['"]([a-z]+)['"][^>]*?>""", re.S)
NAME = re.compile(r"""name=['"]([^'"]+)['"]""")
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def strip_comments(text: str) -> str:
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    text = re.sub(r"(?m)//.*$", "", text)
    return text


def page_files(root: Path):
    files = list(root.rglob("*.page.ts"))
    integrators = root / "integrators"
    if integrators.is_dir():
        files += list(integrators.rglob("*.ts"))
    return [p for p in files if p.is_file() and not any(s in p.parts for s in SKIP_DIRS)]


def main() -> int:
    ap = argparse.ArgumentParser(description="Page composition: page > area(header|body) > row|section.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    kinds = []
    areas = set()
    for p in page_files(root):
        text = strip_comments(p.read_text(encoding="utf-8", errors="ignore"))
        for m in CONTAINER.finditer(text):
            kind = m.group(1)
            kinds.append(kind)
            if kind == "area":
                nm = NAME.search(m.group(0))
                if nm:
                    areas.add(nm.group(1))

    page_count = kinds.count("page")
    fails = []
    if page_count == 0:
        fails.append('no page container (kind="page")')
    elif page_count > 1:
        fails.append(f'{page_count} page containers (kind="page") — nested page (a page has exactly one)')
    role_areas = {a for a in areas if a in ("header", "body") or a.endswith(("-header", "-body"))}
    if not role_areas:
        fails.append("no role area (need area name header|body)")

    if fails:
        for f in fails:
            print(f"FAIL: {f}")
        return 1
    print('PASS: page → area(header|body) → row|section (single page, role areas present)')
    return 0


if __name__ == "__main__":
    sys.exit(main())
