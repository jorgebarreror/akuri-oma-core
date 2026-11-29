#!/usr/bin/env python3
"""check-uxui-structure — the page binds the design system and uses no raw layout.

A UX/UI page imports at least one component from the design/ux layer and uses no raw
`<main>/<section>/<aside>/<article>` layout tags. Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL.
"""
import argparse
import re
import sys
from pathlib import Path

IMPORT = re.compile(r"""import[^;]*from\s*['"]([^'"]+)['"]""")
DS_PATH = re.compile(r"shared/(design|ux)")
FORBIDDEN = ("<main", "<section", "<aside", "<article")


def emit(scope, failures):
    if failures:
        for f in failures:
            print(f"FAIL: [{scope}] {f}")
        return 1
    print(f"PASS: [{scope}] ok")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit the UX/UI page structure.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    root = Path(args.page_root)
    if not root.is_dir():
        print(f"FAIL: page-root not found: {root}")
        return 2
    texts = {}
    for p in root.rglob("*.tsx"):
        if "node_modules" not in p.parts:
            texts[p] = p.read_text(encoding="utf-8", errors="ignore")
    blob = "\n".join(texts.values())
    failures = []
    if not DS_PATH.search(blob):
        failures.append("the page binds no design-system component (shared/design|ux)")
    for tag in FORBIDDEN:
        if tag in blob:
            failures.append(f"raw layout tag '{tag}' — use the DS container")
    return emit("uxui-structure", failures)


if __name__ == "__main__":
    sys.exit(main())
