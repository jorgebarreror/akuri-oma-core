#!/usr/bin/env python3
"""GATE for rule: no-http-client-in-page (Angular).

Scope: Angular PAGE components (rule `scope: Angular page components`). A page reaches the
backend through its feature service, NEVER through HttpClient / @angular/common/http.

The gate evaluates PER PAGE DIRECTORY:
  - given a page directory, it checks that page slice;
  - given a larger tree (an instance root), it finds every `*.page.ts` and checks each page slice.

Feature services that live OUTSIDE a page directory are the legitimate HTTP boundary and are not
scanned: the rule constrains the page, not the whole application. `*.spec.ts` files are skipped
(a test double may legitimately use HttpClientTestingModule).

- --action=audit : FAIL if any page slice imports HttpClient / @angular/common/http.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

NEEDLES = ("HttpClient", "from '@angular/common/http'", 'from "@angular/common/http"')
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def strip_comments(text: str) -> str:
    """A mention in a comment is documentation, not a call."""
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    text = re.sub(r"(?m)//.*$", "", text)
    return text


def is_skipped(p: Path) -> bool:
    return any(part in SKIP_DIRS for part in p.parts)


def page_dirs(root: Path) -> list[Path]:
    """The page slice(s) to audit: the root itself when it holds a page, else one per page."""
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


def offenses(page_dir: Path) -> list[Path]:
    out = []
    for p in sorted(page_dir.rglob("*.ts")):
        if not p.is_file() or is_skipped(p) or p.name.endswith(".spec.ts"):
            continue
        text = strip_comments(p.read_text(encoding="utf-8", errors="ignore"))
        if any(n in text for n in NEEDLES):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Angular page must not use HttpClient directly.")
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

    bad = []
    for page_dir in dirs:
        bad.extend(offenses(page_dir))

    if bad:
        for p in bad:
            print(f"FAIL: direct HTTP in page: {p}")
        print("FAIL: a page reaches the backend through its feature service, not HttpClient")
        return 1

    print(f"PASS: no direct HttpClient in {len(dirs)} page slice(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
