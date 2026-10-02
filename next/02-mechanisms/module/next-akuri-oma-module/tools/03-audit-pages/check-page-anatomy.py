#!/usr/bin/env python3
"""check-page-anatomy — each page in the module keeps the logic seam.

Where a page folder has a data layer (`*.data.ts`), it must have a contract
(`*.contract.ts`). Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", ".next", ".git")


def main() -> int:
    ap = argparse.ArgumentParser(description="Each page keeps its logic seam.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: [page-anatomy] module-root not found: {root}")
        return 1
    failures = []
    for page in root.rglob("page.tsx"):
        if any(s in page.parts for s in SKIP_DIRS):
            continue
        d = page.parent
        has_data = any(d.glob("*.data.ts")) or any(d.glob("*.data.tsx"))
        has_contract = any(d.glob("*.contract.ts")) or any(d.glob("*.contract.tsx"))
        if has_data and not has_contract:
            failures.append(f"{d.relative_to(root)}: a page with a data layer needs a <page>.contract.ts")
    if failures:
        for f in failures:
            print(f"FAIL: [page-anatomy] {f}")
        return 1
    print("PASS: [page-anatomy] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
