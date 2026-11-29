#!/usr/bin/env python3
"""GATE postgres-jsonb: JSON payload columns use jsonb."""
import argparse
import re
import sys
from pathlib import Path

BAD = re.compile(r"\bJSON\b(?!B)", re.I)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="create", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: jsonb is a schema invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    schema = root / "database" / "schema.sql"
    if not schema.is_file():
        print("FAIL: database/schema.sql not found")
        return 1
    text = schema.read_text(encoding="utf-8", errors="ignore")
    if BAD.search(text):
        print("FAIL: JSON type found; use JSONB")
        return 1
    if "jsonb" not in text.lower():
        print("FAIL: no jsonb column found")
        return 1
    print("PASS: JSON payloads use jsonb")
    return 0


if __name__ == "__main__":
    sys.exit(main())
