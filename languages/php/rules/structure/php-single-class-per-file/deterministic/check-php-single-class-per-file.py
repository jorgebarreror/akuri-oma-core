#!/usr/bin/env python3
"""GATE php-single-class-per-file: at most one class/interface/trait per PHP file."""
import argparse
import re
import sys
from pathlib import Path

TYPE_RE = re.compile(r"^\s*(?:final\s+|abstract\s+)?(?:class|interface|trait)\s+[A-Za-z0-9_]+", re.M)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: one class per file is a source invariant; nothing to generate")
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
        count = len(TYPE_RE.findall(text))
        if count == 0:
            continue
        checked += 1
        if count > 1:
            failures.append(f"{path.relative_to(root)}: {count} class-like declarations")
    if failures:
        for item in failures[:50]:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} files)")
        return 1
    print(f"PASS: {checked} PHP files keep one class-like declaration")
    return 0


if __name__ == "__main__":
    sys.exit(main())
