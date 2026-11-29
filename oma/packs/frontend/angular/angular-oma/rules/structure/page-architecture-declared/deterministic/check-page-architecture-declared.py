#!/usr/bin/env python3
"""GATE for rule: page-architecture-declared (Angular / Akuri-OMA structural norm).

The page orchestrator MUST declare, in a comment block, the architecture that defines the
page (declare, don't infer). The comment carries the marker `@akuri-page` and the required
keys: `page`, `route`, `view`, `function`, `spine`.

- --action=audit : FAIL on any *.page.ts without the declarative block or missing a key.
- --action=create/fix : report the offenders (a human writes the block); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

MARKER = "@akuri-page"
REQUIRED = ("page", "route", "view", "function", "spine")
BLOCK = re.compile(r"/\*\*(.*?)\*/", re.DOTALL)
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def declared_block(text: str):
    for m in BLOCK.finditer(text):
        if MARKER in m.group(1):
            return m.group(1)
    return None


def offenses(root: Path):
    out = []
    for p in root.rglob("*.page.ts"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        block = declared_block(p.read_text(encoding="utf-8", errors="ignore"))
        if block is None:
            out.append((p, f"no architecture block ({MARKER})"))
            continue
        missing = [k for k in REQUIRED if not re.search(rf"\b{k}\s*:", block, re.IGNORECASE)]
        if missing:
            out.append((p, "missing keys: " + ", ".join(missing)))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="The orchestrator declares its page architecture.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenses(root)
    if bad:
        for p, why in bad:
            print(f"FAIL: {why}: {p}")
        return 1
    print("PASS: every page declares its architecture in the orchestrator comments")
    return 0


if __name__ == "__main__":
    sys.exit(main())
