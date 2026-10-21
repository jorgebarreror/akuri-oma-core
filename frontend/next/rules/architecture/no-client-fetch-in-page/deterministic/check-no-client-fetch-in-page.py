#!/usr/bin/env python3
"""GATE for rule: no-client-fetch-in-page (Next.js).

A `"use client"` component never calls fetch() directly; data flows through the page
data layer. Exit: 0 PASS; 1 FAIL.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "tools" / "lib"))
from rulegate import emit, read_all  # noqa: E402

FETCH_RE = re.compile(r"\bfetch\s*\(")


def main() -> int:
    ap = argparse.ArgumentParser(description="Gate for rule: no-client-fetch-in-page")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if args.action in ("create", "fix"):
        return emit("no-client-fetch-in-page", [])
    if not root.exists():
        return 2
    scope = root if root.is_dir() else root.parent
    failures = []
    for p, t in read_all(scope).items():
        is_client = '"use client"' in t or "'use client'" in t
        if is_client and FETCH_RE.search(t):
            failures.append(f"{p.name}: client component calls fetch() directly — go through the data layer")
    return emit("no-client-fetch-in-page", failures)


if __name__ == "__main__":
    sys.exit(main())
