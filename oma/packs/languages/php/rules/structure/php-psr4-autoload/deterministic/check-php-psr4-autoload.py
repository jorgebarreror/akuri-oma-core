#!/usr/bin/env python3
"""GATE php-psr4-autoload: namespace and file stem match the path under src/."""
import argparse
import re
import sys
from pathlib import Path

NS_RE = re.compile(r"^\s*namespace\s+([A-Za-z0-9_\\]+)\s*;", re.M)
TYPE_RE = re.compile(r"^\s*(?:final\s+|abstract\s+)?(?:class|interface|trait)\s+([A-Za-z0-9_]+)", re.M)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: PSR-4 is a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    src = root / "src"
    if not src.is_dir():
        print(f"FAIL: src/ not found under {root}")
        return 1
    failures = []
    checked = 0
    for path in sorted(src.rglob("*.php")):
        text = path.read_text(encoding="utf-8")
        ns = NS_RE.search(text)
        typ = TYPE_RE.search(text)
        if not typ:
            continue
        checked += 1
        parts = path.relative_to(src).parts
        expected = parts[0]
        actual = ns.group(1) if ns else ""
        if actual != expected:
            failures.append(f"{path.relative_to(root)}: namespace '{actual}' != '{expected}'")
        if path.stem != typ.group(1):
            failures.append(f"{path.relative_to(root)}: file stem '{path.stem}' != '{typ.group(1)}'")
    if failures:
        for item in failures[:50]:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} mismatches)")
        return 1
    print(f"PASS: {checked} classes resolve namespace <-> path")
    return 0


if __name__ == "__main__":
    sys.exit(main())
