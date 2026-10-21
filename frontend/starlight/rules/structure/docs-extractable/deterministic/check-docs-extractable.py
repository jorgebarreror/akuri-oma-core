#!/usr/bin/env python3
"""GATE for rule: docs-extractable (Starlight).

Documentation that is meant to be extracted into the docs site lives in a `docs/` folder
(a module's or a page's relevant documentation). Every markdown there MUST start with a
top-level `# ` heading (after optional frontmatter) so the extractor can identify the
document title.

The gate is inert (PASS) when the target has no `docs/` folder.
"""

import argparse
import re
import sys
from pathlib import Path

H1 = re.compile(r"^#\s+\S", re.MULTILINE)
SKIP_DIRS = ("node_modules", ".astro", "dist", "build", ".git")


def doc_files(root: Path):
    out = []
    for d in root.rglob("docs"):
        if not d.is_dir() or any(s in d.parts for s in SKIP_DIRS):
            continue
        for p in d.rglob("*.md"):
            if p.is_file() and not any(s in p.parts for s in SKIP_DIRS):
                out.append(p)
    return out


def first_meaningful(text: str) -> str:
    body = text
    if text.startswith("---"):
        end = text.find("\n---", 3)
        if end != -1:
            body = text[end + 4:]
    return body


def main() -> int:
    ap = argparse.ArgumentParser(description="Docs under docs/ must be extractable (a top-level heading).")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    files = doc_files(root)
    if not files:
        print("PASS: no docs/ markdown under the target")
        return 0
    bad = [p for p in files if not H1.search(first_meaningful(p.read_text(encoding="utf-8", errors="ignore")))]
    if bad:
        for p in bad:
            print(f"FAIL: not extractable (no top-level '# ' heading): {p}")
        return 1
    print(f"PASS: all {len(files)} docs/ markdown files are extractable")
    return 0


if __name__ == "__main__":
    sys.exit(main())
