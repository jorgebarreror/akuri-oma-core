#!/usr/bin/env python3
"""GATE for rule: mariadb-utf8mb4-charset (MariaDB).

MariaDB must use the `utf8mb4` charset. The legacy charsets `latin1` and `utf8mb3`, and
the bare `utf8` charset (`charset=utf8`, i.e. NOT `utf8mb4`), must not appear in a
connection URL, configuration, PHP connection file or SQL schema.

- --action=audit : FAIL when `latin1`, `utf8mb3`, `charset=utf8` (without mb4) or
  `CHARACTER SET utf8` / `COLLATE utf8` (without mb4) appears.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

LATIN1 = re.compile(r"latin1", re.IGNORECASE)
UTF8MB3 = re.compile(r"utf8mb3", re.IGNORECASE)
BARE_UTF8 = re.compile(r"charset\s*[=:]\s*['\"]?utf8(?!mb4)", re.IGNORECASE)
BARE_SCHEMA_UTF8 = re.compile(r"(?:CHARACTER\s+SET|COLLATE)\s+utf8(?!mb4)", re.IGNORECASE)
SKIP_DIRS = ("node_modules", "dist", ".git", "coverage", "vendor", "storage", ".akuri", "tests")
EXTS = (
    ".ts", ".js", ".mjs", ".cjs", ".py", ".php", ".sql", ".env", ".yaml", ".yml",
    ".json", ".ini", ".cnf", ".conf", ".toml",
)
NAMES = (".env", "my.cnf", "database.ini")


def config_files(root: Path):
    return [
        p
        for p in root.rglob("*")
        if p.is_file()
        and not any(s in p.parts for s in SKIP_DIRS)
        and (p.suffix in EXTS or p.name in NAMES)
    ]


def offenses(root: Path):
    out = []
    for p in config_files(root):
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        checks = (
            (LATIN1, "latin1"),
            (UTF8MB3, "utf8mb3"),
            (BARE_UTF8, "charset=utf8"),
            (BARE_SCHEMA_UTF8, "CHARACTER SET/COLLATE utf8"),
        )
        for rx, label in checks:
            for m in rx.finditer(text):
                out.append((p, label, m.group(0)[:40]))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="MariaDB uses utf8mb4, never legacy charsets.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    bad = offenses(root)
    if bad:
        for p, label, lit in bad:
            print(f"FAIL: legacy charset {label!r} ({lit!r}) in {p}")
        print(f"FAIL: {len(bad)} legacy charset reference(s); use utf8mb4")
        return 1
    print("PASS: no legacy charset reference; MariaDB uses utf8mb4")
    return 0


if __name__ == "__main__":
    sys.exit(main())
