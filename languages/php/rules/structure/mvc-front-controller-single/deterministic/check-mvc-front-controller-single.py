#!/usr/bin/env python3
"""GATE mvc-front-controller-single: one public entry point and a rewrite to it."""
import argparse
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--entry", default="public/index.php")
    ap.add_argument("--rewrite", default=".htaccess")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: the front controller is a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    entry = root / args.entry
    rewrites = [root / args.rewrite, root / "public" / ".htaccess"]
    if not entry.is_file():
        print(f"FAIL: entry point not found: {args.entry}")
        return 1
    found = [p for p in rewrites if p.is_file() and "index.php" in p.read_text(encoding="utf-8")]
    if not found:
        print(f"FAIL: no rewrite points to index.php: {args.rewrite} or public/.htaccess")
        return 1
    public = root / "public"
    extras = [
        p for p in public.rglob("index.php")
        if p.resolve() != entry.resolve()
    ]
    if extras:
        for p in extras[:10]:
            print(f"FAIL: extra PHP entry point: {p.relative_to(root)}")
        print("RESULT: FAIL")
        return 1
    print("PASS: single front controller and rewrite are in place")
    return 0


if __name__ == "__main__":
    sys.exit(main())
