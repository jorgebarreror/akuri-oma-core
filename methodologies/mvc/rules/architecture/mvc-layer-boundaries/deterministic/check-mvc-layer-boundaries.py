#!/usr/bin/env python3
"""GATE mvc-layer-boundaries: Core does not depend on Controllers/Services/Views."""
import argparse
import re
import sys
from pathlib import Path

BAD_RE = re.compile(r"\b(?:Controllers|Services|Middlewares|Views)\\")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--core", default="src/Core")
    ap.add_argument("--ext", default=".php")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: layer boundaries are a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    folder = root / args.core
    if not folder.is_dir():
        print(f"FAIL: core folder not found: {args.core}")
        return 1
    failures = []
    for path in sorted(folder.rglob(f"*{args.ext}")):
        for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if BAD_RE.search(line):
                failures.append(f"{path.relative_to(root)}:{i}: {line.strip()[:90]}")
    if failures:
        for item in failures[:50]:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} findings)")
        return 1
    print("PASS: Core has no upward dependencies")
    return 0


if __name__ == "__main__":
    sys.exit(main())
