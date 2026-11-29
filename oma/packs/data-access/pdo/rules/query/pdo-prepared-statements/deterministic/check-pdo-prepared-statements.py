#!/usr/bin/env python3
"""GATE pdo-prepared-statements: no interpolated SQL literals in PDO calls."""
import argparse
import re
import sys
from pathlib import Path

CALL_RE = re.compile(r"->(?:query|exec|prepare)\s*\(")
QUOTES = {'"', "'"}


def first_argument(text: str, open_paren: int) -> str:
    i = open_paren + 1
    depth = 0
    quote = None
    out = []
    while i < len(text):
        ch = text[i]
        if quote:
            out.append(ch)
            if ch == "\\" and i + 1 < len(text):
                out.append(text[i + 1])
                i += 2
                continue
            if ch == quote:
                quote = None
            i += 1
            continue
        if ch in QUOTES:
            quote = ch
            out.append(ch)
            i += 1
            continue
        if ch == "(":
            depth += 1
        elif ch == ")":
            if depth == 0:
                break
            depth -= 1
        elif ch == "," and depth == 0:
            break
        out.append(ch)
        i += 1
    return "".join(out).strip()


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: prepared statements are a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    failures = []
    calls = 0
    for path in sorted(root.rglob("*.php")):
        if any(part in {"storage", ".git", "vendor"} for part in path.parts):
            continue
        text = path.read_text(encoding="utf-8")
        for match in CALL_RE.finditer(text):
            calls += 1
            arg = first_argument(text, match.end() - 1)
            if not arg or arg[0] not in QUOTES:
                continue
            if "$" in arg:
                line = text.count("\n", 0, match.start()) + 1
                failures.append(f"{path.relative_to(root)}:{line}: interpolated SQL literal")
            elif re.search(r"[\"']\s*\.\s*\$", arg):
                line = text.count("\n", 0, match.start()) + 1
                failures.append(f"{path.relative_to(root)}:{line}: SQL literal concatenated with a variable")
    if failures:
        for item in failures[:50]:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} findings, {calls} calls)")
        return 1
    print(f"PASS: {calls} PDO calls, no interpolated SQL literals")
    return 0


if __name__ == "__main__":
    sys.exit(main())
