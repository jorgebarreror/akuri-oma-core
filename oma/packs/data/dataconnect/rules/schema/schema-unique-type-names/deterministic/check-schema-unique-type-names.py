#!/usr/bin/env python3
"""GATE for rule: schema-unique-type-names (Data Connect).

Firebase Data Connect compiles every `*.gql` under `schema/` into ONE schema, so a
type name may be declared only once across the whole schema. A duplicate breaks the
build.

- --action=audit : FAIL if any `type <Name>` is declared in more than one file.
- --action=create/fix : report the collisions (a human merges them); FAIL if any remain.
"""

import argparse
import re
import sys
from collections import defaultdict
from pathlib import Path

TYPE = re.compile(r"^\s*type\s+(\w+)", re.MULTILINE)
SKIP = ("node_modules", "dist", ".dataconnect", ".git")


def schema_files(root: Path):
    base = root / "schema" if (root / "schema").is_dir() else root
    out = []
    for p in base.rglob("*.gql"):
        if any(s in p.parts for s in SKIP):
            continue
        out.append(p)
    return out


def collisions(root: Path):
    seen = defaultdict(list)
    for p in schema_files(root):
        for m in TYPE.finditer(p.read_text(encoding="utf-8", errors="ignore")):
            seen[m.group(1)].append(p)
    return {name: files for name, files in seen.items() if len(files) > 1}


def main() -> int:
    ap = argparse.ArgumentParser(description="Unique type names across the schema.")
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

    dups = collisions(root)
    if dups:
        for name, files in sorted(dups.items()):
            print(f"FAIL: type {name} declared in: " + ", ".join(str(f) for f in files))
        print(f"FAIL: {len(dups)} duplicate type name(s)")
        return 1
    print("PASS: every type name is unique across the schema")
    return 0


if __name__ == "__main__":
    sys.exit(main())
