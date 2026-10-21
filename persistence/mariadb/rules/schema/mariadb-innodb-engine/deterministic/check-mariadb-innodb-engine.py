#!/usr/bin/env python3
"""GATE mariadb-innodb-engine: every CREATE TABLE uses ENGINE=InnoDB."""
import argparse
import re
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: the storage engine is a schema invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    database = root / "database"
    if not database.is_dir():
        print(f"FAIL: database/ not found under {root}")
        return 1
    failures = []
    tables = 0
    for path in sorted(database.rglob("*.sql")):
        text = path.read_text(encoding="utf-8", errors="ignore")
        for statement in re.split(r";\s*\n", text):
            if not re.search(r"\bCREATE\s+TABLE\b", statement, re.I):
                continue
            tables += 1
            name = re.search(
                r"CREATE\s+TABLE(?:\s+IF\s+NOT\s+EXISTS)?\s+`?([A-Za-z0-9_]+)`?",
                statement, re.I,
            )
            label = name.group(1) if name else "<unknown>"
            if not re.search(r"ENGINE\s*=\s*InnoDB", statement, re.I):
                failures.append(f"{path.relative_to(root)}: table {label} is not InnoDB")
    if failures:
        for item in failures[:50]:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} tables)")
        return 1
    print(f"PASS: {tables} tables use InnoDB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
