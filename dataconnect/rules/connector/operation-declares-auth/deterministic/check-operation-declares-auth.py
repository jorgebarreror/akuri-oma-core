#!/usr/bin/env python3
"""GATE for rule: operation-declares-auth (Data Connect).

Every GraphQL operation in a connector (`query` / `mutation`) must declare an
explicit authorization level with `@auth(level: ...)`. An operation without `@auth`
is ambiguous about who may call it.

- --action=audit : FAIL if any operation lacks `@auth(...)`.
- --action=create/fix : report the offenders (a human adds @auth); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

OP = re.compile(r"^(query|mutation)\s+(\w+)\s*\(", re.MULTILINE)
SKIP = ("node_modules", "dist", ".dataconnect", ".git")


def connector_files(root: Path):
    base = root / "connectors" if (root / "connectors").is_dir() else root
    return [p for p in base.rglob("*.gql") if not any(s in p.parts for s in SKIP)]


def offenses(root: Path):
    out = []
    for p in connector_files(root):
        text = p.read_text(encoding="utf-8", errors="ignore")
        for m in OP.finditer(text):
            brace = text.find("{", m.end())
            chunk = text[m.start():brace] if brace != -1 else text[m.start():]
            if "@auth(" not in chunk:
                out.append((p, m.group(2)))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Every connector operation declares @auth.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    files = connector_files(root)
    if not files:
        print(f"FAIL: no connector *.gql found under {args.path}")
        return 1

    bad = offenses(root)
    if bad:
        for p, name in bad:
            print(f"FAIL: operation {name} has no @auth in {p}")
        print(f"FAIL: {len(bad)} operation(s) without @auth")
        return 1
    print("PASS: every connector operation declares @auth")
    return 0


if __name__ == "__main__":
    sys.exit(main())
