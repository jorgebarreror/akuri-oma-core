#!/usr/bin/env python3
"""GATE for rule: no-direct-browser-apis (Next.js).

A server component (no `"use client"`) never touches a browser API
(`window`, `document`, `localStorage`, `sessionStorage`, `navigator`): they do not exist
on the server. Exit: 0 PASS; 1 FAIL.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "tools" / "lib"))
from rulegate import emit, read_all  # noqa: E402

BROWSER_RE = re.compile(r"\b(window|document|localStorage|sessionStorage|navigator)\s*[.\[(]")


def main() -> int:
    ap = argparse.ArgumentParser(description="Gate for rule: no-direct-browser-apis")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if args.action in ("create", "fix"):
        return emit("no-direct-browser-apis", [])
    if not root.exists():
        return 2
    scope = root if root.is_dir() else root.parent
    failures = []
    for p, t in read_all(scope, suffixes=(".tsx", ".ts")).items():
        is_client = '"use client"' in t or "'use client'" in t
        if is_client:
            continue
        m = BROWSER_RE.search(t)
        if m and not p.name.endswith(".client.ts"):
            failures.append(f"{p.name}: server component uses browser API '{m.group(1)}' — mark it 'use client' or move it to an effect")
    return emit("no-direct-browser-apis", failures)


if __name__ == "__main__":
    sys.exit(main())
