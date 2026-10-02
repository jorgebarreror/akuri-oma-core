#!/usr/bin/env python3
"""GATE for rule: no-raw-img (Angular / Akuri-OMA, element group: images).

An image MUST be optimized and accessible: every `<img>` uses `ngSrc` (NgOptimizedImage,
lazy + sized) and carries `alt`. A raw `src` on a component image is forbidden.

- --action=audit : FAIL on any `<img>` missing `ngSrc` or `alt`.
- --action=create/fix : report the offenders (a human fixes them); FAIL if any remain.
"""

import argparse
import re
import sys
from pathlib import Path

IMG = re.compile(r"<img\b[^>]*>", re.IGNORECASE | re.DOTALL)
SKIP_DIRS = ("node_modules", "dist", "build", ".git", "assets", "public")


def offenses(root: Path):
    out = []
    for p in list(root.rglob("*.ts")) + list(root.rglob("*.html")):
        if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        for tag in IMG.findall(text):
            missing = []
            if "ngSrc" not in tag:
                missing.append("ngSrc")
            if "alt" not in tag:
                missing.append("alt")
            if missing:
                out.append((p, "img missing " + "/".join(missing)))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Images use ngSrc + alt (optimized, accessible).")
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
    print("PASS: every <img> uses ngSrc and alt")
    return 0


if __name__ == "__main__":
    sys.exit(main())
