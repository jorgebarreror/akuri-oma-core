#!/usr/bin/env python3
"""GATE for rule: schema-table-has-key (Data Connect).

Every `type X @table(...)` must have a primary key: either an `id` field, or an
explicit composite `key: [...]` in the `@table` directive. A `@table` type with
neither cannot be addressed by a stable identity.

- --action=audit : FAIL if any @table type declares neither `id` nor `key:`.
- --action=create/fix : report the offenders (a human adds the key); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

TABLE = re.compile(r"type\s+(\w+)\s+@table([^\n{]*)", re.MULTILINE)
ID = re.compile(r"^\s*id\s*:", re.MULTILINE)
KEY = re.compile(r"\bkey\s*:\s*\[")
SKIP = ("node_modules", "dist", ".dataconnect", ".git")


def schema_files(root: Path):
    base = root / "schema" if (root / "schema").is_dir() else root
    return [p for p in base.rglob("*.gql") if not any(s in p.parts for s in SKIP)]


def block(text: str, start: int):
    i = text.find("{", start)
    if i == -1:
        return ""
    depth, j = 0, i
    while j < len(text):
        if text[j] == "{":
            depth += 1
        elif text[j] == "}":
            depth -= 1
            if depth == 0:
                return text[i:j]
        j += 1
    return text[i:]


def offenses(root: Path):
    out = []
    for p in schema_files(root):
        text = p.read_text(encoding="utf-8", errors="ignore")
        for m in TABLE.finditer(text):
            name, directive = m.group(1), m.group(2)
            body = block(text, m.end())
            if not ID.search(body) and not KEY.search(directive):
                out.append((p, name))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Every @table type declares id or key.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    if not schema_files(root):
        print(f"FAIL: no schema *.gql found under {args.path}")
        return 1

    bad = offenses(root)
    if bad:
        for p, name in bad:
            print(f"FAIL: @table type {name} has neither id nor key in {p}")
        print(f"FAIL: {len(bad)} @table type(s) without a primary key")
        return 1
    print("PASS: every @table type declares id or key")
    return 0


if __name__ == "__main__":
    sys.exit(main())
