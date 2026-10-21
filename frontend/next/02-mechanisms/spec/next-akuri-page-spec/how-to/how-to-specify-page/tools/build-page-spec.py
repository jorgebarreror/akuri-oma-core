#!/usr/bin/env python3
"""DETERMINISTIC BUILDER: build-page-spec — scaffold a Next.js page-spec from the template.

Contract: ENTRY ARGUMENTS in, RESULT out.

Usage:
    python3 tools/build-page-spec.py --path <out.spec.yaml> [--slug <slug>] [--action create|audit|fix]

Exit:
    0 -> PASS
    1 -> FAIL
    2 -> invalid entry condition (template not found)
"""

import argparse
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
# tools -> how-to-specify-page -> how-to -> <mechanism root>
MECHANISM = HERE.parents[2]
TEMPLATE = MECHANISM / "templates" / "page-spec.template.yaml"


def main() -> int:
    ap = argparse.ArgumentParser(description="Scaffold a Next.js page-spec from the template.")
    ap.add_argument("--path", required=True, help="Destination .spec.yaml.")
    ap.add_argument("--slug", default="", help="Page slug (fills <page-name>/<module>).")
    ap.add_argument("--action", default="create", choices=["create", "audit", "fix"])
    args = ap.parse_args()

    out = Path(args.path)
    if args.action == "audit":
        ok = out.exists()
        print(("PASS: " if ok else "FAIL: not found: ") + str(out))
        return 0 if ok else 1

    if out.exists() and args.action == "create":
        print(f"PASS: page-spec already present: {out}")
        return 0

    if not TEMPLATE.exists():
        print(f"FAIL: template not found: {TEMPLATE}")
        return 2

    text = TEMPLATE.read_text(encoding="utf-8")
    if args.slug:
        text = text.replace("<page-name>", args.slug).replace("<module>", args.slug)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(text, encoding="utf-8")
    print(f"PASS: wrote {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
