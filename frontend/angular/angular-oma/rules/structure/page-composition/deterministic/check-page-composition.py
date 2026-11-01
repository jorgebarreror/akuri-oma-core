#!/usr/bin/env python3
"""GATE for rule: page-composition (Angular / Akuri-OMA structural norm).

A page composes as `page → area(header|body) → row|section`:
  - the page root is exactly ONE `kind="page"` container (never nested);
  - the page carries at least one ROLE area (`header` / `body`, or a `*-header` /
    `*-body` suffix).

Scope: page templates and integrators (`scope: Angular page templates and integrators`). The gate
evaluates PER PAGE DIRECTORY: given a page directory it checks that page; given a larger tree it
finds every `*.page.ts` and checks each page slice. Counting page containers across a whole
instance would require exactly one page in the entire application, which is not the invariant.

- --action=audit : FAIL when a page root is not `kind="page"`, when a `page` is nested, or when a
  page carries no role area.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

CONTAINER = re.compile(r"""<ds-container\b[^>]*?kind=['"]([a-z]+)['"][^>]*?>""", re.S)
NAME = re.compile(r"""name=['"]([^'"]+)['"]""")
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def is_skipped(p: Path) -> bool:
    return any(part in SKIP_DIRS for part in p.parts)


def page_dirs(root: Path) -> list[Path]:
    if any(root.glob("*.page.ts")):
        return [root]
    if not root.is_dir():
        return []
    dirs = {
        p.parent
        for p in root.rglob("*.page.ts")
        if p.is_file() and not is_skipped(p)
    }
    return sorted(dirs)


def strip_comments(text: str) -> str:
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    text = re.sub(r"(?m)//.*$", "", text)
    return text


def page_slice_files(page_dir: Path) -> list[Path]:
    return [
        p
        for p in page_dir.rglob("*.ts")
        if p.is_file() and not is_skipped(p) and not p.name.endswith(".spec.ts")
    ]


def audit_page(page_dir: Path) -> list[str]:
    kinds = []
    areas = set()
    for p in page_slice_files(page_dir):
        text = strip_comments(p.read_text(encoding="utf-8", errors="ignore"))
        for m in CONTAINER.finditer(text):
            kind = m.group(1)
            kinds.append(kind)
            if kind == "area":
                nm = NAME.search(m.group(0))
                if nm:
                    areas.add(nm.group(1))

    fails = []
    page_count = kinds.count("page")
    if page_count == 0:
        fails.append('no page container (kind="page")')
    elif page_count > 1:
        fails.append(f'{page_count} page containers (kind="page") — nested page')
    role_areas = {a for a in areas if a in ("header", "body") or a.endswith(("-header", "-body"))}
    if not role_areas:
        fails.append("no role area (need area name header|body)")
    return fails


def main() -> int:
    ap = argparse.ArgumentParser(description="Page composition: page > area(header|body) > row|section.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    dirs = page_dirs(root)
    if not dirs:
        print(f"FAIL: no *.page.ts found under {root} — is this a page or an instance root?")
        return 1

    bad = 0
    for page_dir in dirs:
        fails = audit_page(page_dir)
        if not fails:
            continue
        bad += 1
        for f in fails:
            print(f"FAIL: {f}: {page_dir}")

    if bad:
        print(f"FAIL: {bad}/{len(dirs)} page(s) do not compose as page → area(header|body)")
        return 1

    print(f"PASS: page → area(header|body) → row|section in {len(dirs)} page(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
