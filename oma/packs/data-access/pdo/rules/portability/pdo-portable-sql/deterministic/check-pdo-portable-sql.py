#!/usr/bin/env python3
"""GATE pdo-portable-sql: no MySQL-only SQL constructs in application/schema files."""
import argparse
import re
import sys
from pathlib import Path

PATTERNS = [
    (re.compile(r"ON\s+DUPLICATE\s+KEY", re.I), "ON DUPLICATE KEY UPDATE"),
    (re.compile(r"ORDER\s+BY\s+RAND\s*\(\s*\)", re.I), "ORDER BY RAND()"),
    (re.compile(r"\bDATE_FORMAT\s*\(", re.I), "DATE_FORMAT()"),
    (re.compile(r"\bIF\s*\("), "IF()"),
]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: portable SQL is a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    failures = []
    files = 0
    for base in ("src", "database"):
        folder = root / base
        if not folder.is_dir():
            continue
        for path in sorted(folder.rglob("*")):
            if path.suffix not in {".php", ".sql"}:
                continue
            files += 1
            for i, line in enumerate(path.read_text(encoding="utf-8", errors="ignore").splitlines(), 1):
                for regex, label in PATTERNS:
                    if regex.search(line):
                        failures.append(f"{path.relative_to(root)}:{i}: {label}")
    if failures:
        for item in failures[:50]:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} findings across {files} files)")
        return 1
    print(f"PASS: no MySQL-only SQL constructs in {files} files")
    return 0


if __name__ == "__main__":
    sys.exit(main())
