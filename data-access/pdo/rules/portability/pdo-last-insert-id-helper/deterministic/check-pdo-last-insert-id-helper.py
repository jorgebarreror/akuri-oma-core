#!/usr/bin/env python3
"""GATE pdo-last-insert-id-helper: lastInsertId is centralized in one helper."""
import argparse
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--helper", default="src/Core/Database.php")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: the insert-id helper is a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    helper = (root / args.helper).resolve()
    failures = []
    calls = 0
    for path in sorted(root.rglob("*.php")):
        if any(part in {"storage", ".git", "vendor"} for part in path.parts):
            continue
        text = path.read_text(encoding="utf-8")
        if "lastInsertId(" not in text:
            continue
        calls += text.count("lastInsertId(")
        if path.resolve() != helper:
            failures.append(f"{path.relative_to(root)}: lastInsertId outside {args.helper}")
    if failures:
        for item in failures[:50]:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} files, {calls} calls)")
        return 1
    print(f"PASS: lastInsertId is centralized ({calls} calls)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
