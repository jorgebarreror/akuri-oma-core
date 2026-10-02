#!/usr/bin/env python3
"""GATE for rule: instance-conformance (Next.js).

A Next.js instance follows the App Router layout: `tsconfig.json` plus an `app/`
(or `src/app/`) directory. Exit: 0 PASS; 1 FAIL.
"""
import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "tools" / "lib"))
from rulegate import emit  # noqa: E402


def main() -> int:
    ap = argparse.ArgumentParser(description="Gate for rule: instance-conformance")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if args.action in ("create", "fix"):
        return emit("instance-conformance", [])
    if not root.is_dir():
        return 2
    failures = []
    if not (root / "tsconfig.json").exists():
        failures.append("tsconfig.json not found")
    if not ((root / "app").is_dir() or (root / "src" / "app").is_dir()):
        failures.append("no app/ (App Router) directory")
    return emit("instance-conformance", failures)


if __name__ == "__main__":
    sys.exit(main())
