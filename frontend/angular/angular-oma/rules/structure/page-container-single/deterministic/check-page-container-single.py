#!/usr/bin/env python3
"""GATE for rule: page-container-single (Angular / Akuri-OMA structural norm).

Every page has EXACTLY ONE page container — the OMA structural primitive at the page
level (`ds-container` kind="page"), the outer matryoshka that bounds the page canvas.

Scope: page templates and integrators (`scope: Angular page templates and integrators`). The gate
evaluates PER PAGE DIRECTORY: given a page directory it checks that page; given a larger tree it
finds every `*.page.ts` and checks each page slice. Counting `kind="page"` across a whole instance
would require exactly one page in the entire application, which is not the invariant.

- --action=audit : FAIL if any page declares zero or more than one page container.
- --action=create/fix : report the offenders (a human adds/removes the container); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

PAGE = re.compile(r"""kind=['"]page['"]""")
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
    """Ignore DOC mentions: the rule counts real containers, not `kind="page"` in comments."""
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    text = re.sub(r"(?m)//.*$", "", text)
    return text


def page_slice_files(page_dir: Path) -> list[Path]:
    files = list(page_dir.rglob("*.ts"))
    return [
        p
        for p in files
        if p.is_file() and not is_skipped(p) and not p.name.endswith(".spec.ts")
    ]


def count_page_containers(page_dir: Path) -> int:
    n = 0
    for p in page_slice_files(page_dir):
        n += len(PAGE.findall(strip_comments(p.read_text(encoding="utf-8", errors="ignore"))))
    return n


def main() -> int:
    ap = argparse.ArgumentParser(description="Exactly one page container per page.")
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
        n = count_page_containers(page_dir)
        if n == 1:
            continue
        bad += 1
        if n == 0:
            print(f'FAIL: no page container (kind="page") — the page canvas is missing: {page_dir}')
        else:
            print(f'FAIL: {n} page containers (kind="page") — a page has exactly one: {page_dir}')

    if bad:
        print(f"FAIL: {bad}/{len(dirs)} page(s) do not declare exactly one page container")
        return 1

    print(f'PASS: exactly one page container (kind="page") in {len(dirs)} page(s)')
    return 0


if __name__ == "__main__":
    sys.exit(main())
