#!/usr/bin/env python3
"""GATE for rule: mysql-utf8mb4-charset (MySQL).

MySQL must use the `utf8mb4` charset. The legacy charsets `latin1`, `utf8mb3` and a
bare `utf8` (i.e. `charset=utf8`, `character-set-server=utf8`, without `mb4`) must not
appear in a connection URL or in configuration (my.cnf, compose files, `.env` schema).

- --action=audit : FAIL if a legacy charset appears in a connection URL or config.
- --action=create/fix : report the offenders; FAIL if any remain.
- No matching file : PASS (not applicable).
"""

import argparse
import re
import sys
from pathlib import Path

# `(?<![0-9a-z])` keeps us off longer identifiers; `(?!mb4)` is what makes `utf8mb4`
# the ONLY accepted utf8 family value (bare `utf8`, `utf8mb3` are legacy).
LATIN1 = re.compile(r"(?<![0-9a-z])latin1\b", re.IGNORECASE)
UTF8MB3 = re.compile(r"(?<![0-9a-z])utf8mb3\b", re.IGNORECASE)
BARE_UTF8 = re.compile(r"(?<![0-9a-z])utf8(?!mb4)(?![0-9a-z])", re.IGNORECASE)
PATTERNS = (
    (LATIN1, "legacy charset `latin1`"),
    (UTF8MB3, "legacy charset `utf8mb3`"),
    (BARE_UTF8, "legacy `utf8` (expected `utf8mb4`)"),
)

SKIP_DIRS = ("node_modules", "dist", ".git", ".neon", "coverage", ".next", "vendor")
EXTS = (".cnf", ".ini", ".conf", ".yml", ".yaml", ".sql", ".ts", ".js", ".mjs", ".cjs", ".py")


def config_files(root: Path):
    out = []
    for p in root.rglob("*"):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        name = p.name.lower()
        if (
            p.suffix in EXTS
            or name in ("my.cnf", ".env")
            or name.startswith(".env.")
            or name.startswith("dockerfile")
            or name.startswith("docker-compose")
            or name.startswith("compose")
        ):
            out.append(p)
    return out


def offenses(root: Path):
    out = []
    for p in config_files(root):
        try:
            lines = p.read_text(encoding="utf-8", errors="ignore").splitlines()
        except OSError:
            continue
        for i, line in enumerate(lines, start=1):
            for rx, why in PATTERNS:
                if rx.search(line):
                    out.append((p, i, why))
                    break
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="MySQL uses utf8mb4, never a legacy charset.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    bad = offenses(root)
    if bad:
        for p, line, why in bad:
            print(f"FAIL: {why} at {p}:{line}")
        print(f"FAIL: {len(bad)} legacy charset reference(s) (expected utf8mb4)")
        return 1
    print("PASS: MySQL configuration uses utf8mb4 (no legacy charset)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
