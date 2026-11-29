#!/usr/bin/env python3
"""GATE php-request-abstraction: no direct $_GET/$_POST/$_REQUEST outside Core/Request.php."""
import argparse
import re
import sys
from pathlib import Path

PATTERNS = [
    re.compile(r"\$_GET\b"),
    re.compile(r"\$_POST\b"),
    re.compile(r"\$_REQUEST\b"),
    re.compile(r"filter_input\s*\(\s*INPUT_(?:GET|POST|REQUEST)\b"),
]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: request abstraction is a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    failures = []
    scanned = 0
    for base in ("src", "public"):
        folder = root / base
        if not folder.is_dir():
            continue
        for path in sorted(folder.rglob("*.php")):
            rel = path.relative_to(root).as_posix()
            if rel == "src/Core/Request.php":
                continue
            scanned += 1
            for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
                if any(p.search(line) for p in PATTERNS):
                    failures.append(f"{rel}:{i}: {line.strip()[:90]}")
    if failures:
        for item in failures[:50]:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} direct accesses)")
        return 1
    print(f"PASS: {scanned} PHP files use the request abstraction only")
    return 0


if __name__ == "__main__":
    sys.exit(main())
