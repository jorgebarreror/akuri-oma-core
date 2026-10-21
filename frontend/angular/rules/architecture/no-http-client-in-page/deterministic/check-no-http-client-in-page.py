#!/usr/bin/env python3
"""GATE for rule: no-http-client-in-page (Angular).

A page reaches the backend ONLY through the api-sdk port; it MUST NOT import
Angular's HttpClient or make direct HTTP calls.

- --action=audit : fail if any *.ts under the page imports HttpClient / @angular/common/http.
- --action=create/fix : nothing to auto-fix (a page must be rewritten to use the
  api-sdk); report the offending files as guidance and FAIL if any remain.
"""

import argparse
import sys
from pathlib import Path

NEEDLES = ("HttpClient", "from '@angular/common/http'", 'from "@angular/common/http"')


def offenses(root: Path):
    out = []
    for p in root.rglob("*.ts"):
        text = p.read_text(encoding="utf-8", errors="ignore")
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

    bad = offenses(root)
    if bad:
        for p in bad:
            print(f"FAIL: direct HTTP in page: {p}")
        print("FAIL: reach the backend through the api-sdk, not HttpClient")
        return 1
    print("PASS: no direct HttpClient in the page")
    return 0


if __name__ == "__main__":
    sys.exit(main())
