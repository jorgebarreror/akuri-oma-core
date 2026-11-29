#!/usr/bin/env python3
"""GATE for rule: bounded-queries (Prisma).

An unbounded `findMany()` can exceed the query response size (Prisma error P6009).
Every `findMany()` call MUST bound ROWS at the top level of its argument object
with `take:` or `cursor:`. `select:` limits columns, not rows, so it does not
satisfy this gate, and a nested `select`/`take` never counts.

- --action=audit : FAIL listing every `findMany(` call whose depth-1 argument
  object has neither `take:` nor `cursor:`.
- --action=create/fix : report the offenders; FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

FIND = re.compile(r"\bfindMany\s*\(")
SKIP_DIRS = ("node_modules", "dist", ".git", ".next", "coverage")
EXTS = (".ts", ".js", ".mjs", ".cjs", ".tsx", ".jsx")


def blank(text: str, start: int, end: int, chars: list) -> None:
    for k in range(start, end):
        if chars[k] != "\n":
            chars[k] = " "


def mask(text: str) -> str:
    """Best-effort blanking of comments and string/template literals."""
    chars = list(text)
    i, n = 0, len(text)
    while i < n:
        c = text[i]
        if c == "/" and i + 1 < n and text[i + 1] == "/":
            j = text.find("\n", i)
            j = n if j == -1 else j
            blank(text, i, j, chars)
            i = j
        elif c == "/" and i + 1 < n and text[i + 1] == "*":
            j = text.find("*/", i + 2)
            j = n if j == -1 else j + 2
            blank(text, i, j, chars)
            i = j
        elif c in ("'", '"', "`"):
            quote = c
            j = i + 1
            while j < n:
                if text[j] == "\\":
                    j += 2
                    continue
                if text[j] == quote:
                    j += 1
                    break
                j += 1
            blank(text, i, j, chars)
            i = j
        else:
            i += 1
    return "".join(chars)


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
    return text[open_idx + 1 :]


def top_level_keys(region: str):
    """Keys directly inside the outermost object literal of the call args."""
    keys, stack = set(), []
    i, n = 0, len(region)
    while i < n:
        c = region[i]
        if c in "({[":
            stack.append(c)
            i += 1
        elif c in ")}]":
            if stack:
                stack.pop()
            i += 1
        elif c.isalpha() or c in "_$":
            j = i
            while j < n and (region[j].isalnum() or region[j] in "_$"):
                j += 1
            ident = region[i:j]
            k = j
            while k < n and region[k] in " \t\r\n":
                k += 1
            if k < n and region[k] == ":" and stack == ["{"]:
                keys.add(ident)
            i = j
        else:
            i += 1
    return keys


def source_files(root: Path):
    return [
        p
        for p in root.rglob("*")
        if p.suffix in EXTS and p.is_file() and not any(s in p.parts for s in SKIP_DIRS)
    ]


def main() -> int:
    ap = argparse.ArgumentParser(description="every findMany() bounds rows with take or cursor")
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
        masked = mask(text)
        for m in FIND.finditer(masked):
            region = balanced(masked, m.end() - 1)
            keys = top_level_keys(region)
            if "take" not in keys and "cursor" not in keys:
                line = masked.count("\n", 0, m.start()) + 1
                offenders.append(
                    f"{p}:{line}: unbounded findMany() (top level has no take/cursor)"
                )

    if offenders:
        for o in offenders:
            print(f"FAIL: {o}")
        print(f"FAIL: {len(offenders)} unbounded findMany() call(s)")
        return 1
    print("PASS: every findMany() bounds rows with take or cursor")
    return 0


if __name__ == "__main__":
    sys.exit(main())
