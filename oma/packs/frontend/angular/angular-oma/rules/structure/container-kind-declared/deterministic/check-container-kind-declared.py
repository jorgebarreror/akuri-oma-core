#!/usr/bin/env python3
"""GATE for rule: container-kind-declared (Angular / Akuri-OMA structural norm).

Every OMA structural primitive (in Angular, the `ds-container` element) MUST declare its
KIND — its level in the canonical spine — WITH NO EXCEPTIONS:

  display → page → area → row | block → section → subsection → content

The gate parses each complete `<ds-container …>` tag and checks the `kind` inside it.

- --action=audit : FAIL if a `ds-container` has no `kind` or a non-canonical kind.
- --action=create/fix : report the offenders (a human sets the kind); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

KINDS = {"display", "page", "area", "row", "block", "section", "subsection", "content"}
# The tag is `<ds-container` followed by whitespace or the end of the tag. `\b` also matched
# `<ds-container-inspector-popup />`, a different component, and reported it as a missing kind.
OPEN = re.compile(r"<ds-container(?=[\s/>])")
KIND = re.compile(r"""kind=['"]([a-z]+)['"]""")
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
            if k is None:
                out.append((p, "ds-container without a kind"))
            elif k.group(1) not in KINDS:
                out.append((p, f"non-canonical kind '{k.group(1)}'"))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Every ds-container declares its canonical kind (no exceptions).")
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
    print("PASS: every ds-container declares a canonical kind")
    return 0


if __name__ == "__main__":
    sys.exit(main())
