#!/usr/bin/env python3
"""GATE pdo-transaction-pairing: beginTransaction implies commit and rollBack."""
import argparse
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: transaction pairing is a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    failures = []
    files = 0
    for path in sorted(root.rglob("*.php")):
        if any(part in {"storage", ".git", "vendor"} for part in path.parts):
            continue
        text = path.read_text(encoding="utf-8")
        if "beginTransaction" not in text:
            continue
        files += 1
        missing = [name for name in ("commit", "rollBack") if name not in text]
        if missing:
            failures.append(f"{path.relative_to(root)}: beginTransaction without {', '.join(missing)}")
    if failures:
        for item in failures:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} files)")
        return 1
    print(f"PASS: {files} transactional files pair begin/commit/rollBack")
    return 0


if __name__ == "__main__":
    sys.exit(main())
