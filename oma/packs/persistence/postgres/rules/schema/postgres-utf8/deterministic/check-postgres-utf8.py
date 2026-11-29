#!/usr/bin/env python3
"""GATE postgres-utf8: PostgreSQL uses UTF8, never LATIN1/SQL_ASCII."""
import argparse
import re
import sys
from pathlib import Path

BAD = re.compile(r"LATIN1|SQL_ASCII", re.I)
GOOD = re.compile(r"(ENCODING\s*=\s*'UTF8'|SET\s+client_encoding\s*(?:=|TO)\s*'UTF8')", re.I)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: encoding is a schema invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    files = sorted((root / "database").rglob("*.sql")) if (root / "database").is_dir() else []
    config = root / "config" / "Database.php"
    if config.is_file():
        files.append(config)
    if not files:
        print("FAIL: no database/config files found")
        return 1
    bad = []
    good = False
    for path in files:
        text = path.read_text(encoding="utf-8", errors="ignore")
        if BAD.search(text):
            bad.append(str(path.relative_to(root)))
        if GOOD.search(text):
            good = True
    if bad:
        print("FAIL: non-UTF8 encoding: " + ", ".join(bad))
        return 1
    if not good:
        print("FAIL: no UTF8 encoding/client_encoding declaration")
        return 1
    print("PASS: PostgreSQL uses UTF8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
