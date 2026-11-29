#!/usr/bin/env python3
"""DETERMINISTIC TOOL: check-directive

Guarantees the DIRECTIVE contract: a DIRECTIVE is a CONCEPTUAL normative statement
(A1). It carries NO deterministic gate; its enforcement — the RULE with its gate —
lives in A2, where the directive is applied.

Contract: ENTRY ARGUMENTS in, RESULT out.

Usage:
    python3 tools/check-directive.py --path <directive.md> [--action=create|audit|fix]

Exit:
    0 -> PASS
    1 -> FAIL
    2 -> invalid --action value or invalid entry condition
"""

import argparse
import re
import sys
from pathlib import Path

REQUIRED = ["file", "doc-type", "level", "area", "position", "title", "summary", "category", "scope"]


def split_frontmatter(text: str):
    if not text.startswith("---\n"):
        return None, text
    end = text.find("\n---", 4)
    if end == -1:
        return None, text
    body_start = text.find("\n", end + 1) + 1
    return text[4:end], text[body_start:]


def fields(frontmatter: str) -> dict:
    out = {}
    for line in frontmatter.splitlines():
        m = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if m:
            out[m.group(1)] = m.group(2).strip()
    return out


def validate(path: Path) -> list[str]:
    failures = []
    if not path.exists():
        return [f"directive not found: {path}"]
    frontmatter, _ = split_frontmatter(path.read_text(encoding="utf-8"))
    if frontmatter is None:
        return ["missing FRONTMATTER (must start with ---)"]
    f = fields(frontmatter)
    for key in REQUIRED:
        if key not in f or f[key] == "" or f[key].startswith("<"):
            failures.append(f"missing or placeholder field: {key}")
    if f.get("doc-type") and f["doc-type"] != "DIRECTIVE":
        failures.append(f"doc-type must be DIRECTIVE, found: {f['doc-type']}")
    if f.get("level") and not re.match(r"^L[1-5]$", f["level"]):
        failures.append(f"level must be L1..L5, found: {f['level']}")
    if f.get("area") and not re.match(r"^A[1-3]$", f["area"]):
        failures.append(f"area must be A1..A3, found: {f['area']}")
    return failures


def main() -> int:
    parser = argparse.ArgumentParser(description="Guarantee the directive contract (conceptual, no gate).")
    parser.add_argument("--path", required=True, help="Path to the directive document.")
    parser.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = parser.parse_args()

    path = Path(args.path).resolve()
    if args.action in ("create", "fix") and not path.exists():
        print("FAIL: check-directive does not scaffold; use check-document --action=create --doc-type=DIRECTIVE")
        return 1

    failures = validate(path)
    if failures:
        for item in failures:
            print(f"FAIL: {item}")
        return 1
    print(f"PASS: directive contract satisfied (conceptual, no gate): {args.path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
