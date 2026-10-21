#!/usr/bin/env python3
"""check-no-escape-imports — a module never imports above its own root.

Relative imports must not climb past the segment root; shared code is reached through
the shared library alias. Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path

IMPORT_RE = re.compile(r"""from\s+['"](\.\.?/[^'"]*)['"]""")
SOURCE_SUFFIXES = (".tsx", ".ts", ".jsx", ".js")


def emit(scope: str, failures: list) -> int:
    if failures:
        for f in failures:
            print(f"FAIL: [{scope}] {f}")
        return 1
    print(f"PASS: [{scope}] ok")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit imports that escape the module root.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()
    root = Path(args.module_root)
    if not root.is_dir():
        print(f"FAIL: module-root not found: {root}")
        return 2
    failures = []
    for p in root.rglob("*"):
        if p.suffix not in SOURCE_SUFFIXES or "node_modules" in p.parts:
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        depth = len(p.parent.relative_to(root).parts)
        for spec in IMPORT_RE.findall(text):
            m = re.match(r"^(\.\./)+", spec)
            ups = (len(m.group(0)) // 3) if m else 0
            if ups > depth:
                failures.append(f"{p.relative_to(root)}: import '{spec}' escapes the module root")
    return emit("no-escape-imports", failures)


if __name__ == "__main__":
    sys.exit(main())
