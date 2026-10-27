#!/usr/bin/env python3
"""GATE for rule: page-section-layout (Angular / Akuri-OMA page-body norm).

A page that renders its BODY with the official shell `ds-section-layout` MUST drive it
from the SAME layout state:
  - the `ds-section-layout` tag carries a `registry` (sectionId → component);
  - the page registers its catalog + defaults through `SectionLayoutService.register`.

- --action=audit : FAIL when a page uses `ds-section-layout` without a `registry`
  binding, or without a `SectionLayoutService` `.register(` call in its directory.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

SHELL_TAG = re.compile(r"""<ds-section-layout\b[^>]*?>""", re.S)
REGISTRY = re.compile(r"""\[?\s*registry\s*[=\]]""")
REGISTER = re.compile(r"""\.\s*register\s*\(""")
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def strip_comments(text: str) -> str:
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    text = re.sub(r"(?m)//.*$", "", text)
    return text


def page_dirs(root: Path):
    files = list(root.rglob("*.page.ts"))
    return [p for p in files if p.is_file() and not any(s in p.parts for s in SKIP_DIRS)]


def main() -> int:
    ap = argparse.ArgumentParser(description="Page section-layout: shell ⇄ register ⇄ registry.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    fails = []
    shell_pages = 0
    for page in page_dirs(root):
        page_dir = page.parent
        texts = {}
        for f in page_dir.rglob("*.ts"):
            if any(s in f.parts for s in SKIP_DIRS):
                continue
            texts[f] = strip_comments(f.read_text(encoding="utf-8", errors="ignore"))
        joined = "\n".join(texts.values())
        tags = SHELL_TAG.findall(joined)
        if not tags:
            continue
        shell_pages += 1
        for tag in tags:
            if not REGISTRY.search(tag):
                fails.append(f"{page_dir}: <ds-section-layout> without a [registry] binding")
        if not ("SectionLayoutService" in joined and REGISTER.search(joined)):
            fails.append(f"{page_dir}: uses ds-section-layout but never calls SectionLayoutService.register(...)")

    if fails:
        for f in fails:
            print(f"FAIL: {f}")
        return 1
    if shell_pages == 0:
        print("PASS: no page uses ds-section-layout (nothing to enforce)")
    else:
        print(f"PASS: {shell_pages} page(s) use ds-section-layout with [registry] + SectionLayoutService.register")
    return 0


if __name__ == "__main__":
    sys.exit(main())
