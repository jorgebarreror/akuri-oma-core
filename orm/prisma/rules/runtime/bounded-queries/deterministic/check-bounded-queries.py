#!/usr/bin/env python3
"""GATE for rule: bounded-queries (Prisma).

An unbounded `findMany()` can exceed the query response size (Prisma error P6009).
Every list read must bound its result with `take`, `select` or a `cursor`.

- --action=audit : FAIL listing every `findMany(` call that has none of take/select/cursor.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

FIND = re.compile(r"\.findMany\s*\(")
BOUND = re.compile(r"\b(take|select|cursor)\s*:")
SKIP_DIRS = ("node_modules", "dist", ".git", ".next", "coverage")
EXTS = (".ts", ".js", ".mjs", ".cjs", ".tsx", ".jsx")


def balanced(text: str, open_idx: int) -> str:
    depth, j = 0, open_idx
    while j < len(text):
        if text[j] == "(":
            depth += 1
        elif text[j] == ")":
            depth -= 1
            if depth == 0:
                return text[open_idx + 1 : j]
        j += 1
    return text[open_idx:]


def source_files(root: Path):
    return [p for p in root.rglob("*") if p.suffix in EXTS and not any(s in p.parts for s in SKIP_DIRS)]


def main() -> int:
    ap = argparse.ArgumentParser(description="no unbounded findMany() call")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    offenders = []
    for p in source_files(root):
        text = p.read_text(encoding="utf-8", errors="ignore")
        for m in FIND.finditer(text):
            args_region = balanced(text, m.end() - 1)
            if not BOUND.search(args_region):
                line = text.count("\n", 0, m.start()) + 1
                offenders.append(f"{p}:{line}: unbounded findMany() (no take/select/cursor)")

    if offenders:
        for o in offenders:
            print(f"FAIL: {o}")
        print(f"FAIL: {len(offenders)} unbounded findMany() call(s)")
        return 1
    print("PASS: every findMany() bounds its result")
    return 0


if __name__ == "__main__":
    sys.exit(main())
