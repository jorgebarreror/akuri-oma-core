#!/usr/bin/env python3
"""GATE for rule: next-module-filename-kebab-case (Next.js).

A non-component module — a `.ts`/`.tsx`/`.js`/`.jsx` file that is NOT a JSX component
file (hooks, utils, services, types) — MUST be named in kebab-case (e.g. `use-orders.ts`,
`format-date.ts`). Next.js reserved names and private (`_`) / dynamic (`[...]`) files are
excluded.

- --action=audit : FAIL if any non-component module file is not kebab-case.
- --action=create/fix : report the offenders (a human renames); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

KEBAB = re.compile(r"^[a-z][a-z0-9]*(-[a-z0-9]+)*$")
JSX = re.compile(r"</[A-Za-z]|<[A-Za-z][\w.]*(?:\s[^>]*)?/?>")
SKIP_DIRS = ("node_modules", ".next", "dist", "build", ".git")
RESERVED = {
    "page", "layout", "loading", "error", "global-error", "route", "template", "default",
    "not-found", "sitemap", "robots", "manifest", "opengraph-image", "twitter-image",
    "icon", "apple-icon", "middleware", "instrumentation", "head",
}


def skipped(p: Path) -> bool:
    name = p.name
    if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
        return True
    if name.endswith(".d.ts") or ".config." in name:
        return True
    if name.split(".")[0] in RESERVED or name.startswith("_"):
        return True
    return "[" in name or "]" in name


def is_component(p: Path) -> bool:
    text = p.read_text(encoding="utf-8", errors="ignore")
    if p.suffix in (".tsx", ".jsx") and JSX.search(text):
        return True
    # a React component that renders nothing (returns null) still exports an uppercase name
    return bool(re.search(r"export\s+(?:async\s+)?(?:function|const)\s+[A-Z]", text))


def main() -> int:
    ap = argparse.ArgumentParser(description="Next.js non-component modules must be kebab-case.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    bad = []
    for p in list(root.rglob("*.ts")) + list(root.rglob("*.tsx")) + list(root.rglob("*.js")) + list(root.rglob("*.jsx")):
        if skipped(p) or is_component(p):
            continue
        if not KEBAB.match(p.name.split(".")[0]):
            bad.append(p)
    if bad:
        for p in bad:
            print(f"FAIL: module file not kebab-case: {p}")
        return 1
    print("PASS: every non-component module file is kebab-case")
    return 0


if __name__ == "__main__":
    sys.exit(main())
