#!/usr/bin/env python3
"""GATE for rule: snake-case-map (Neon/Prisma).

Tables are snake_case. A multi-word (camelCase) model name must map its table via
`@@map("snake_case")`. Single-word models need no map. Columns follow Prisma's default
(column = field name), so field-level `@map` is NOT required.

- --action=audit : FAIL if any multi-word model lacks its snake_case @@map.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

CAMEL = re.compile(r"[a-z0-9][A-Z]")
MODEL = re.compile(r"^\s*model\s+(\w+)\s*\{", re.MULTILINE)
MAP_MODEL = re.compile(r"@@map\s*\(\s*[\"']([^\"']+)[\"']\s*\)")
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
            if CAMEL.search(name) and not MAP_MODEL.search(body):
                out.append((p, name))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="multi-word Prisma models map table to snake_case.")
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
            print(f"FAIL: model {name} missing @@map in {p}")
        print(f"FAIL: {len(bad)} multi-word model(s) without @@map")
        return 1
    print("PASS: every multi-word Prisma model maps its table via @@map")
    return 0


if __name__ == "__main__":
    sys.exit(main())
