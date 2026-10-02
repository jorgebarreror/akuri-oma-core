#!/usr/bin/env python3
"""check-route-files — a file exporting HTTP handlers is named `route.ts`.

In the App Router, `route.ts` is the only file Next.js treats as an HTTP handler.
Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path

HANDLER = re.compile(r"export\s+(?:async\s+)?function\s+(GET|POST|PUT|PATCH|DELETE|OPTIONS|HEAD)\b")
SKIP_DIRS = ("node_modules", ".next", ".git")


def main() -> int:
    ap = argparse.ArgumentParser(description="HTTP handlers live in route.ts.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: [route-files] module-root not found: {root}")
        return 1
    failures = []
    for p in list(root.rglob("*.ts")) + list(root.rglob("*.tsx")):
        if any(s in p.parts for s in SKIP_DIRS):
            continue
        if HANDLER.search(p.read_text(encoding="utf-8", errors="ignore")) and p.stem != "route":
            failures.append(f"{p.relative_to(root)}: exports an HTTP handler — name it route.ts")
    if failures:
        for f in failures:
            print(f"FAIL: [route-files] {f}")
        return 1
    print("PASS: [route-files] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
