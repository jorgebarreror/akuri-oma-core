#!/usr/bin/env python3
"""GATE php-secrets-from-env: no literal secret material in config/*.php."""
import argparse
import re
import sys
from pathlib import Path

KEY_RE = re.compile(r"(salt_secret|jwt_secret|password|passwd|secret|api_token|private_key|access_key)", re.I)
LITERAL_RE = re.compile(r"['\"]([^'\"]{12,})['\"]")
ALLOWED = {"dev-only-change-me"}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: secrets are provisioned by environment; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    config = root / "config"
    if not config.is_dir():
        print(f"FAIL: config/ not found under {root}")
        return 1
    failures = []
    checked = 0
    for path in sorted(config.glob("*.php")):
        checked += 1
        for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if not KEY_RE.search(line) or "getenv(" in line:
                continue
            for value in LITERAL_RE.findall(line):
                if value in ALLOWED:
                    continue
                failures.append(f"{path.relative_to(root)}:{i}: literal secret -> {line.strip()[:90]}")
    if failures:
        for item in failures[:50]:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} literal secrets)")
        return 1
    print(f"PASS: {checked} config files keep secrets in the environment")
    return 0


if __name__ == "__main__":
    sys.exit(main())
