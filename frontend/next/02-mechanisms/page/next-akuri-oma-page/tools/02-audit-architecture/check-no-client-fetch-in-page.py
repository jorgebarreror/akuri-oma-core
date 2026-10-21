#!/usr/bin/env python3
"""check-no-client-fetch-in-page — a client component never calls fetch() directly.

In the App Router data flows through the page's data layer (server fetch / server
actions / route handlers). A `"use client"` component talking to the network directly
is a boundary violation.

Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))
from gate import emit, read_all  # noqa: E402

FETCH_RE = re.compile(r"\bfetch\s*\(")


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit client-side fetch in a page.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    texts = read_all(Path(args.page_root))
    failures = []
    for p, t in texts.items():
        is_client = '"use client"' in t or "'use client'" in t
        if is_client and FETCH_RE.search(t):
            failures.append(f"{p.name}: client component calls fetch() directly — go through the data layer")
    return emit("no-client-fetch-in-page", failures)


if __name__ == "__main__":
    sys.exit(main())
