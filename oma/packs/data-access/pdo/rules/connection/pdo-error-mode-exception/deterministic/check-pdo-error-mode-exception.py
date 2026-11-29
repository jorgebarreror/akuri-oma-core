#!/usr/bin/env python3
"""GATE pdo-error-mode-exception: PDO uses ERRMODE_EXCEPTION."""
import argparse
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--config", default="config/Database.php")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: the PDO error mode is a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    config = root / args.config
    if not config.is_file():
        print(f"FAIL: PDO configuration not found: {args.config}")
        return 1
    text = config.read_text(encoding="utf-8")
    missing = []
    if "ATTR_ERRMODE" not in text:
        missing.append("ATTR_ERRMODE")
    if "ERRMODE_EXCEPTION" not in text:
        missing.append("ERRMODE_EXCEPTION")
    if missing:
        print(f"FAIL: missing PDO error settings: {', '.join(missing)}")
        print("RESULT: FAIL")
        return 1
    print("PASS: PDO uses exception error mode")
    return 0


if __name__ == "__main__":
    sys.exit(main())
