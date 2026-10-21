#!/usr/bin/env python3
"""GATE for rule: snake-case-map (Prisma).

Every `model` must map its table with `@@map("snake_case")`, and every camelCase
SCALAR field must map its column with `@map("snake_case")`. Relation fields (whose
type is another model) have no column and are skipped.

- --action=audit : FAIL listing models without @@map and unmapped camelCase scalar fields.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

MODEL = re.compile(r"^\s*model\s+(\w+)\s*\{", re.MULTILINE)
BLOCK = re.compile(r"^\s*(model|enum|type|view)\s+(\w+)\s*\{", re.MULTILINE)
FIELD = re.compile(r"^\s*(\w+)\s+([A-Za-z0-9_]+)(\[\])?(\?)?", re.MULTILINE)
SNAKE = re.compile(r"^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$")
SKIP_DIRS = ("node_modules", "dist", ".git", ".next")


def prisma_files(root: Path):
    return [p for p in root.rglob("schema.prisma") if not any(s in p.parts for s in SKIP_DIRS)]


def body(text: str, open_idx: int):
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


def main() -> int:
    ap = argparse.ArgumentParser(description="models/fields map to snake_case in the DB")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    files = prisma_files(root)
    if not files:
        print(f"FAIL: no schema.prisma found under {args.path}")
        return 1

    offenders = []
    for p in files:
        text = p.read_text(encoding="utf-8", errors="ignore")
        models = {m.group(2) for m in BLOCK.finditer(text) if m.group(1) in ("model", "view")}
        for m in MODEL.finditer(text):
            name = m.group(1)
            body_text = body(text, m.end() - 1)
            if "@@map(" not in body_text:
                offenders.append(f"{p}: model {name} missing @@map")
            for fm in FIELD.finditer(body_text):
                fname, ftype = fm.group(1), fm.group(2)
                if fname in ("model", "enum", "type", "view"):
                    continue
                if ftype in models:
                    continue
                if not SNAKE.match(fname) and "@map(" not in fm.group(0):
                    offenders.append(f"{p}: field {name}.{fname} is camelCase without @map")

    if offenders:
        for o in offenders:
            print(f"FAIL: {o}")
        print(f"FAIL: {len(offenders)} snake_case mapping gap(s)")
        return 1
    print("PASS: models and scalar fields map to snake_case")
    return 0


if __name__ == "__main__":
    sys.exit(main())
