#!/usr/bin/env python3
"""GATE php-session-hardening: session cookie flags are configured."""
import argparse
import sys
from pathlib import Path

REQUIRED = ("cookie_httponly", "use_only_cookies", "cookie_samesite")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: session hardening is a bootstrap invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    boot = root / "public" / "index.php"
    if not boot.is_file():
        print(f"FAIL: public/index.php not found under {root}")
        return 1
    text = boot.read_text(encoding="utf-8")
    missing = [key for key in REQUIRED if key not in text]
    if missing:
        print(f"FAIL: missing session flags: {', '.join(missing)}")
        print("RESULT: FAIL")
        return 1
    print("PASS: session cookie flags are configured")
    return 0


if __name__ == "__main__":
    sys.exit(main())
