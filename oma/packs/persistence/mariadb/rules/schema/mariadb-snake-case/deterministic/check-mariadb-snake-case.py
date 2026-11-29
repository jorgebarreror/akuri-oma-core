#!/usr/bin/env python3
"""GATE mariadb-snake-case: table and column names are lowercase snake_case."""
import argparse
import re
import sys
from pathlib import Path

NAME_RE = re.compile(r"^[a-z][a-z0-9_]*$")
TABLE_RE = re.compile(
    r"CREATE\s+TABLE(?:\s+IF\s+NOT\s+EXISTS)?\s+`?([A-Za-z0-9_]+)`?",
    re.I,
)
COLUMN_RE = re.compile(
    r"^\s*`?([A-Za-z0-9_]+)`?\s+"
    r"(?:BIGINT|INT|SMALLINT|TINYINT|VARCHAR|CHAR|TEXT|LONGTEXT|MEDIUMTEXT|"
    r"DATETIME|DATE|TIMESTAMP|TIME|DECIMAL|NUMERIC|FLOAT|DOUBLE|ENUM|JSON|BOOLEAN)\b",
    re.I,
)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: schema naming is an invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    database = root / "database"
    if not database.is_dir():
        print(f"FAIL: database/ not found under {root}")
        return 1
    failures = []
    checked = 0
    for path in sorted(database.rglob("*.sql")):
        text = path.read_text(encoding="utf-8", errors="ignore")
        for statement in re.split(r";\s*\n", text):
            if not re.search(r"\bCREATE\s+TABLE\b", statement, re.I):
                continue
            table = TABLE_RE.search(statement)
            if table:
                checked += 1
                if not NAME_RE.match(table.group(1)):
                    failures.append(f"{path.relative_to(root)}: table '{table.group(1)}' is not snake_case")
            for line in statement.splitlines():
                col = COLUMN_RE.match(line)
                if col:
                    checked += 1
                    if not NAME_RE.match(col.group(1)):
                        failures.append(f"{path.relative_to(root)}: column '{col.group(1)}' is not snake_case")
    if failures:
        for item in failures[:50]:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} identifiers)")
        return 1
    print(f"PASS: {checked} table/column identifiers use snake_case")
    return 0


if __name__ == "__main__":
    sys.exit(main())
