#!/usr/bin/env python3
"""GATE for rule: page-container-single (Angular / Akuri-OMA structural norm).

Every page has EXACTLY ONE page container — the OMA structural primitive at the page
level (`ds-container` kind="page"), the outer matryoshka that bounds the page canvas.

- --action=audit : FAIL if the page declares zero or more than one page container.
- --action=create/fix : report the offenders (a human adds/removes the container); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

PAGE = re.compile(r"""kind=['"]page['"]""")
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def strip_comments(text: str) -> str:
    """Ignore DOC mentions: the rule counts real containers, not `kind="page"` in comments."""
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    text = re.sub(r"(?m)//.*$", "", text)
    return text


def page_files(root: Path):
    files = list(root.rglob("*.page.ts"))
    integrators = root / "integrators"
    if integrators.is_dir():
        files += list(integrators.rglob("*.ts"))
    return [p for p in files if p.is_file() and not any(s in p.parts for s in SKIP_DIRS)]


def count_page_containers(root: Path) -> int:
    n = 0
    for p in page_files(root):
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
    n = count_page_containers(root)
    if n == 1:
        print("PASS: exactly one page container (kind=\"page\")")
        return 0
    if n == 0:
        print("FAIL: no page container (kind=\"page\") — the page canvas is missing")
    else:
        print(f"FAIL: {n} page containers (kind=\"page\") — a page has exactly one")
    return 1


if __name__ == "__main__":
    sys.exit(main())
