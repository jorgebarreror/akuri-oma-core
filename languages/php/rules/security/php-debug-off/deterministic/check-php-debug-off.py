#!/usr/bin/env python3
"""GATE php-debug-off: display_errors is governed by APP_DEBUG, never hardcoded on."""
import argparse
import re
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: error display is configured in the bootstrap; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    boot = root / "public" / "index.php"
    if not boot.is_file():
        print(f"FAIL: public/index.php not found under {root}")
        return 1
    text = boot.read_text(encoding="utf-8")
    failures = []
    for i, line in enumerate(text.splitlines(), 1):
        if re.search(r"display_errors['\"]?\s*,\s*['\"]?1['\"]?", line):
            failures.append(f"public/index.php:{i}: display_errors hardcoded on")
    if "APP_DEBUG" not in text and "app_config('debug')" not in text:
        failures.append("public/index.php: display_errors is not governed by APP_DEBUG")
    if failures:
        for item in failures:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} findings)")
        return 1
    print("PASS: display_errors is governed by APP_DEBUG")
    return 0


if __name__ == "__main__":
    sys.exit(main())
