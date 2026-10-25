#!/usr/bin/env python3
"""GATE mvc-thin-controller: controllers do not own SQL or persistence."""
import argparse
import re
import sys
from pathlib import Path

SQL_RE = re.compile(
    r"->(?:query|prepare|exec)\s*\(|new\s+PDO\b|Config\\Database|"
    r"\b(?:SELECT|INSERT|UPDATE|DELETE)\b\s+",
    re.I,
)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--controllers", default="src/Controllers")
    ap.add_argument("--ext", default=".php")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: thin controllers are a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    folder = root / args.controllers
    if not folder.is_dir():
        print(f"FAIL: controllers folder not found: {args.controllers}")
        return 1
    failures = []
    for path in sorted(folder.rglob(f"*{args.ext}")):
        for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if SQL_RE.search(line):
                failures.append(f"{path.relative_to(root)}:{i}: {line.strip()[:90]}")
    if failures:
        for item in failures[:50]:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} findings)")
        return 1
    print("PASS: controllers contain no SQL or persistence calls")
    return 0


if __name__ == "__main__":
    sys.exit(main())
