#!/usr/bin/env python3
"""GATE for rule: connector-has-operations (Data Connect).

Every connector directory must declare at least one GraphQL operation (`query` or
`mutation`) across its `*.gql` files. A connector with no operations exposes nothing
and should not exist.

- --action=audit : FAIL if any connector directory declares no operation.
- --action=create/fix : report the empty connectors; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

OP = re.compile(r"^(query|mutation)\s+\w+", re.MULTILINE)
SKIP = ("node_modules", "dist", ".dataconnect", ".git")


def connector_dirs(root: Path):
    base = root / "connectors" if (root / "connectors").is_dir() else root
    dirs = []
    for d in sorted(base.iterdir()) if base.is_dir() else []:
        if not d.is_dir() or d.name.startswith("."):
            continue
        if any(d.glob("*.gql")) or (d / "connector.yaml").exists():
            dirs.append(d)
    return dirs


def offenses(root: Path):
    out = []
    for d in connector_dirs(root):
        has = False
        for p in d.rglob("*.gql"):
            if any(s in p.parts for s in SKIP):
                continue
            if OP.search(p.read_text(encoding="utf-8", errors="ignore")):
                has = True
                break
        if not has:
            out.append(d)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Every connector declares at least one operation.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    dirs = connector_dirs(root)
    if not dirs:
        print(f"FAIL: no connector directories found under {args.path}")
        return 1

    bad = offenses(root)
    if bad:
        for d in bad:
            print(f"FAIL: connector {d.name} declares no operation")
        print(f"FAIL: {len(bad)} connector(s) without operations")
        return 1
    print(f"PASS: all {len(dirs)} connectors declare at least one operation")
    return 0


if __name__ == "__main__":
    sys.exit(main())
