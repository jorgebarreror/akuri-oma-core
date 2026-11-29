#!/usr/bin/env python3
"""GATE for rule: pgbouncer-transaction-pooler (Prisma).

A transaction pooler (PgBouncer, e.g. Supabase on port 6543) does not support
prepared statements; without `pgbouncer=true` Prisma raises: prepared statement
"s2" does not exist. Migrations must also bypass the pooler through a `directUrl`.

Detection is unchanged, but every printed line is redacted: credentials in URLs
become `://***:***@`, long tokens are masked, and a final assertion replaces any
line that still looks like it carries credentials with `[redacted]`.

- --action=audit : FAIL if a pooled connection URL lacks `pgbouncer=true`, or if a
  pooler is detected but `schema.prisma` declares no `directUrl`.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

URL = re.compile(r"(?:postgres|postgresql)://[^\s\"'`)\]]+")
POOLER = re.compile(r"(:6543\b)|(pooler)")
DIRECT_URL = re.compile(r"directUrl\s*=\s*env\s*\(")
SKIP_DIRS = ("node_modules", "dist", ".git", ".next", "coverage")
SCAN_SUFFIX = (".ts", ".js", ".mjs", ".cjs", ".py", ".prisma", ".sh", ".yml", ".yaml", ".json", ".env", ".example")

CRED_URL = re.compile(r"://(?!\*\*\*:)[^/\s:@]+:[^/\s@]+@")
LONG_TOKEN = re.compile(r"[A-Za-z0-9_\-]{20,}")


def redact(line: str) -> str:
    line = CRED_URL.sub("://***:***@", line)
    line = LONG_TOKEN.sub("***", line)
    return line


def safe_print(line: str) -> None:
    line = redact(line)
    if CRED_URL.search(line):
        line = "[redacted]"
    print(line)


def candidate_files(root: Path):
    out = []
    for p in root.rglob("*"):
        if any(s in p.parts for s in SKIP_DIRS) or not p.is_file():
            continue
        if p.suffix in SCAN_SUFFIX or p.name.startswith(".env"):
            out.append(p)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="pooled prisma connection sets pgbouncer=true and directUrl")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        safe_print(f"FAIL: path not found: {args.path}")
        return 1

    offenders = []
    pooler_seen = False
    for p in candidate_files(root):
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        for m in URL.finditer(text):
            url = m.group(0)
            if POOLER.search(url):
                pooler_seen = True
                if "pgbouncer=true" not in url:
                    display = redact(url)
                    offenders.append(f"{p}: pooled URL missing 'pgbouncer=true' ({display[:48]}...)")

    if pooler_seen:
        schemas = [s for s in root.rglob("schema.prisma") if not any(x in s.parts for x in SKIP_DIRS)]
        if not any(DIRECT_URL.search(s.read_text(encoding="utf-8", errors="ignore")) for s in schemas):
            offenders.append("pooler detected but schema.prisma declares no directUrl for migrations")

    if offenders:
        for o in offenders:
            safe_print(f"FAIL: {o}")
        safe_print(f"FAIL: {len(offenders)} pooled-connection offense(s)")
        return 1
    if not pooler_seen:
        safe_print("PASS: no transaction pooler detected; rule not applicable")
        return 0
    safe_print("PASS: pooled connection sets pgbouncer=true and declares directUrl")
    return 0


if __name__ == "__main__":
    sys.exit(main())
