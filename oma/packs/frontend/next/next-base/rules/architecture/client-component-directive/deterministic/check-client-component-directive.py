#!/usr/bin/env python3
"""GATE for rule: client-component-directive (Next.js).

A `.tsx` file that uses a React hook (`useState`, `useEffect`, ...) MUST declare the
`"use client"` directive, and it MUST be the first statement (before any import).
Mirrors the Angular `no-http-client-in-page` architectural concern in its own technology.
"""

import argparse
import re
import sys
from pathlib import Path

HOOK = re.compile(
    r"\buse(?:State|Effect|Ref|Context|Reducer|Callback|Memo|LayoutEffect|"
    r"ImperativeHandle|Transition|DeferredValue|SyncExternalStore|Optimistic|"
    r"ActionState|FormStatus|Id)\s*\("
)
DIRECTIVE = re.compile(r"""^\s*['"]use client['"]""", re.MULTILINE)
IMPORT = re.compile(r"^\s*import\s", re.MULTILINE)
SKIP_DIRS = ("node_modules", ".next", "dist", "build", ".git")


def offenses(root: Path):
    out = []
    for p in root.rglob("*.tsx"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        if not HOOK.search(text):
            continue
        d = DIRECTIVE.search(text)
        imp = IMPORT.search(text)
        if d is None:
            out.append((p, 'uses hooks without "use client"'))
        elif imp is not None and imp.start() < d.start():
            out.append((p, '"use client" is not the first statement'))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Client components must declare 'use client' first.")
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
    print('PASS: every hook-using component declares "use client" first')
    return 0


if __name__ == "__main__":
    sys.exit(main())
