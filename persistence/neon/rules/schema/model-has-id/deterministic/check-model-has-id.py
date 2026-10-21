#!/usr/bin/env python3
"""GATE for rule: model-has-id (Neon/Prisma).

Every `model` in a Prisma schema must have a primary key: a scalar field `@id`, or a
composite `@@id([...])` at the block level. A model without a primary key cannot be
addressed by a stable identity.

- --action=audit : FAIL if any model declares neither `@id` nor `@@id`.
- --action=create/fix : report the offenders (a human adds the key); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

MODEL = re.compile(r"^\s*model\s+(\w+)\s*\{", re.MULTILINE)
SCALAR_ID = re.compile(r"@id")
COMPOSITE_ID = re.compile(r"@@id\s*\(")
SKIP = ("node_modules", "dist", ".git", ".neon")


def prisma_files(root: Path):
    return [p for p in root.rglob("schema.prisma") if not any(s in p.parts for s in SKIP)]


def block(text: str, open_idx: int):
    """Return the model body between the brace at open_idx and its matching close."""
    depth, j = 0, open_idx
    while j < len(text):
        if text[j] == "{":
            depth += 1
        elif text[j] == "}":
            depth -= 1
            if depth == 0:
                return text[open_idx + 1 : j]
        j += 1
    return text[open_idx:]


def offenses(root: Path):
    out = []
    for p in prisma_files(root):
        text = p.read_text(encoding="utf-8", errors="ignore")
        for m in MODEL.finditer(text):
            name = m.group(1)
            body = block(text, m.end() - 1)
            if not SCALAR_ID.search(body) and not COMPOSITE_ID.search(body):
                out.append((p, name))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Every Prisma model declares @id or @@id.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    if not prisma_files(root):
        print(f"FAIL: no prisma/schema.prisma found under {args.path}")
        return 1

    bad = offenses(root)
    if bad:
        for p, name in bad:
            print(f"FAIL: model {name} has neither @id nor @@id in {p}")
        print(f"FAIL: {len(bad)} model(s) without a primary key")
        return 1
    print("PASS: every Prisma model declares @id or @@id")
    return 0


if __name__ == "__main__":
    sys.exit(main())
