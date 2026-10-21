#!/usr/bin/env python3
"""check-pages-wired — every child folder of a segment is routed or organizational.

A child folder is valid when it is a route/shell (`page.tsx`/`layout.tsx`), a module (it
carries a `pages/` folder), a known slot (`pages`, `sections`, `docs`, …) or organizational
(`(group)`, `_private`, `[dynamic]`). Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import sys
from pathlib import Path

ROUTE_FILES = ("page.tsx", "page.jsx", "page.ts", "page.js", "layout.tsx", "layout.jsx", "layout.js")
SLOTS = {"pages", "layouts", "sections", "business", "docs", "i18n", "assets",
         "models", "state", "data", "contracts", "components"}


def main() -> int:
    ap = argparse.ArgumentParser(description="Segment child folders are routed or organizational.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: [pages-wired] module-root not found: {root}")
        return 1
    failures = []
    for d in sorted(root.iterdir()):
        if not d.is_dir() or d.name == "node_modules":
            continue
        if d.name.startswith(("_", "(", "[")) or d.name in SLOTS or (d / "pages").is_dir():
            continue
        if not any((d / f).exists() for f in ROUTE_FILES):
            failures.append(f"{d.name}/ is not routed — add page.tsx/layout.tsx, a pages/ folder or prefix '_'")
    if failures:
        for f in failures:
            print(f"FAIL: [pages-wired] {f}")
        return 1
    print("PASS: [pages-wired] ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
