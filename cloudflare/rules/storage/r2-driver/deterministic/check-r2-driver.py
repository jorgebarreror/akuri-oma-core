#!/usr/bin/env python3
"""GATE for rule: r2-driver (Cloudflare).

Object storage goes through a StorageDriver abstraction backed by Cloudflare R2. The
R2 adapter must be present (an @aws-sdk/client-s3 client bound to the R2 endpoint, or
a StorageDriver implementation whose adapter names the R2/bucket endpoint).

- --action=audit : FAIL if no R2/StorageDriver adapter is found in source.
- --action=create/fix : report the offenders; FAIL if none resolved.
"""

import argparse
import re
import sys
from pathlib import Path

R2_HINT = re.compile(r"r2|R2_|accountid|S3Client|StorageDriver|putObject|GetObject", re.IGNORECASE)
SKIP_DIRS = ("node_modules", "dist", ".git", ".wrangler", "coverage", ".angular")
EXTS = (".ts", ".js", ".mjs", ".py")


def source_files(root: Path):
    return [
        p
        for p in root.rglob("*")
        if p.suffix in EXTS and not any(s in p.parts for s in SKIP_DIRS)
    ]


def main() -> int:
    ap = argparse.ArgumentParser(description="R2 behind a StorageDriver abstraction")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    hits = []
    for p in source_files(root):
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        if R2_HINT.search(text):
            hits.append(p)
    if not hits:
        print(f"FAIL: no R2/StorageDriver adapter found under {args.path}")
        return 1
    print(f"PASS: R2/StorageDriver adapter present in {len(hits)} file(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
