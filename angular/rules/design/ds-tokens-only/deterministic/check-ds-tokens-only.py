#!/usr/bin/env python3
"""GATE for rule: ds-tokens-only (Angular / Akuri-OMA).

Every element and component is semantically coupled to the tokens: it MUST NOT carry a
literal visual value (hex/rgb/hsl/oklch color). The whole look is a small group of token
files; changing DS/theme re-binds tokens, it never edits components.

- --action=audit : FAIL on any component/template holding a literal color.
- --action=create/fix : report the offenders (a human replaces them with a token); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

HEX = re.compile(r"#[0-9a-fA-F]{6,8}\b")
FUNC = re.compile(r"\b(?:rgba?|hsla?|oklch)\s*\(")
SKIP_DIRS = ("node_modules", "dist", "build", ".git", "docs")
SKIP_SUFFIX = (".d.ts", ".spec.ts")


def offenses(root: Path):
    out = []
    for p in list(root.rglob("*.ts")) + list(root.rglob("*.html")):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        if p.name.endswith(SKIP_SUFFIX):
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        hit = HEX.search(text) or FUNC.search(text)
        if hit:
            out.append((p, hit.group(0)))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="No literal visual values; tokens only.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    bad = offenses(root)
    if bad:
        for p, v in bad:
            print(f"FAIL: literal visual value '{v}' (use a token): {p}")
        return 1
    print("PASS: no literal visual values (tokens only)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
