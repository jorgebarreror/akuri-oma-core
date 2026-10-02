#!/usr/bin/env python3
"""GATE for rule: content-page-frontmatter (Starlight).

Every Starlight content page (a `.md`/`.mdx` under a `content/` tree) MUST declare
frontmatter with a non-empty `title` (Starlight requires it to render a page).
"""

import argparse
import re
import sys
from pathlib import Path

TITLE = re.compile(r"^title\s*:\s*\S", re.MULTILINE)
SKIP_DIRS = ("node_modules", ".astro", "dist", "build", ".git")


def pages(root: Path):
    out = []
    for p in list(root.rglob("*.md")) + list(root.rglob("*.mdx")):
        if any(s in p.parts for s in SKIP_DIRS):
            continue
        if p.is_file() and "content" in p.parts:
            out.append(p)
    return out


def has_title(text: str) -> bool:
    if not text.startswith("---"):
        return False
    end = text.find("\n---", 3)
    if end == -1:
        return False
    return bool(TITLE.search(text[3:end]))


def main() -> int:
    ap = argparse.ArgumentParser(description="Starlight content pages must declare a title.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    files = pages(root)
    if not files:
        print("PASS: no Starlight content pages under the target")
        return 0
    bad = [p for p in files if not has_title(p.read_text(encoding="utf-8", errors="ignore"))]
    if bad:
        for p in bad:
            print(f"FAIL: content page without a frontmatter title: {p}")
        return 1
    print(f"PASS: all {len(files)} content pages declare a frontmatter title")
    return 0


if __name__ == "__main__":
    sys.exit(main())
