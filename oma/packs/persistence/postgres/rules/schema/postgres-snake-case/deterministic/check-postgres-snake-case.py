#!/usr/bin/env python3
"""GATE postgres-snake-case: table and column names are lowercase snake_case."""
import argparse
import re
import sys
from pathlib import Path

NAME_RE = re.compile(r"^[a-z][a-z0-9_]*$")
TABLE_RE = re.compile(r"CREATE\s+TABLE(?:\s+IF\s+NOT\s+EXISTS)?\s+([A-Za-z0-9_]+)", re.I)
COLUMN_RE = re.compile(
    r"^\s*([A-Za-z0-9_]+)\s+"
    r"(?:BIGINT|INTEGER|INT|SMALLINT|VARCHAR|CHAR|TEXT|TIMESTAMP|DATE|TIME|"
    r"NUMERIC|DECIMAL|BOOLEAN|UUID|JSONB|CITEXT|DOUBLE|REAL)\b",
    re.I,
)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="create", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: naming is a schema invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    schema = root / "database" / "schema.sql"
    if not schema.is_file():
        print("FAIL: database/schema.sql not found")
        return 1
    failures = []
    checked = 0
    for statement in re.split(r";\s*\n", schema.read_text(encoding="utf-8")):
        if not re.search(r"\bCREATE\s+TABLE\b", statement, re.I):
            continue
        table = TABLE_RE.search(statement)
        if table:
            checked += 1
            if not NAME_RE.match(table.group(1)):
                failures.append(f"table {table.group(1)}")
        for line in statement.splitlines():
            col = COLUMN_RE.match(line)
            if col:
                checked += 1
                if not NAME_RE.match(col.group(1)):
                    failures.append(f"column {col.group(1)}")
    if failures:
        print("FAIL: " + ", ".join(failures[:20]))
        return 1
    print(f"PASS: {checked} identifiers use snake_case")
    return 0


if __name__ == "__main__":
    sys.exit(main())
