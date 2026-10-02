#!/usr/bin/env python3
"""DETERMINISTIC BUILDER: build-page-spec — scaffold a page-spec from the template.

Idempotent: writes the spec only if absent (unless --force). Fills identity + the
architectural_block/descriptor page+route so the author only completes the rest.

Usage:
    python3 build-page-spec.py --out <page>.spec.yaml --id PG-0000 --name "Sign In" \
        --route /auth/sign-in --surface AUTH --module auth --type auth [--view VL1] [--function FL0] [--force]

Exit: 0 written/updated; 1 not overwritten (exists); 2 invalid entry.
"""
import argparse
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
TEMPLATE = HERE.parent.parent / "templates" / "page-spec.template.yaml"


def main() -> int:
    ap = argparse.ArgumentParser(description="Scaffold a page-spec from the template.")
    ap.add_argument("--out", required=True)
    ap.add_argument("--id", required=True)
    ap.add_argument("--name", required=True)
    ap.add_argument("--route", required=True)
    ap.add_argument("--surface", required=True)
    ap.add_argument("--module", required=True)
    ap.add_argument("--type", default="detail")
    ap.add_argument("--view", default="VL2")
    ap.add_argument("--function", dest="fn", default="FL1")
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    if not TEMPLATE.exists():
        print(f"FAIL: template not found: {TEMPLATE}")
        return 2
    out = Path(args.out)
    if out.exists() and not args.force:
        print(f"FAIL: exists (use --force): {out}")
        return 1

    text = TEMPLATE.read_text(encoding="utf-8")
    slug = re.sub(r"[^a-z0-9]+", "-", args.name.lower()).strip("-")
    repl = {
        "PG-0000": args.id,
        "<Page name>": args.name,
        "<page-name>": slug,
        "surface: AUTH": f"surface: {args.surface}",
        "module: <module>": f"module: {args.module}",
        "route: /<path>": f"route: {args.route}",
        "page_type: auth": f"page_type: {args.type}",
        "viewLevel: VL1": f"viewLevel: {args.view}",
        "functionLevel: FL0": f"functionLevel: {args.fn}",
    }
    for a, b in repl.items():
        text = text.replace(a, b)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(text, encoding="utf-8")
    print(f"WROTE: {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
