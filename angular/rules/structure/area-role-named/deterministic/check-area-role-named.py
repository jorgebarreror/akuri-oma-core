#!/usr/bin/env python3
"""GATE for rule: area-role-named (Angular / Akuri-OMA structural norm).

An `area` container positions a complete region inside the page container and MUST be
named by its shell role: `header`, `aside`, `body` or `footer`. The gate parses each
complete `<ds-container …>` tag and, when its kind is `area`, checks the `name` inside it.

- --action=audit : FAIL if an `area` has no `name` or a name outside the canonical roles.
- --action=create/fix : report the offenders (a human names the area); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

ROLES = {"header", "aside", "body", "footer"}
OPEN = re.compile(r"<ds-container\b")
KIND = re.compile(r"""kind=['"]([a-z]+)['"]""")
NAME = re.compile(r"""name=['"]([a-z-]+)['"]""")
SKIP_DIRS = ("node_modules", "dist", "build", ".git")


def each_tag(text: str):
    for m in OPEN.finditer(text):
        end = text.find(">", m.end())
        if end == -1:
            yield text[m.start():]
            return
        yield text[m.start(): end + 1]


def offenses(root: Path):
    out = []
    for p in list(root.rglob("*.ts")) + list(root.rglob("*.html")):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        for tag in each_tag(p.read_text(encoding="utf-8", errors="ignore")):
            k = KIND.search(tag)
            if k is None or k.group(1) != "area":
                continue
            n = NAME.search(tag)
            if n is None:
                out.append((p, "area without a name"))
            elif n.group(1).split("-")[-1] not in ROLES:
                out.append((p, f"area with non-canonical role name '{n.group(1)}'"))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Every area is named by its shell role.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenses(root)
    if bad:
        for p, why in bad:
            print(f"FAIL: {why}: {p}")
        return 1
    print("PASS: every area is named by its shell role (header|aside|body|footer)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
