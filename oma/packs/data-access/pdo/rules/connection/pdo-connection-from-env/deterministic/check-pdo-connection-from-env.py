#!/usr/bin/env python3
"""GATE pdo-connection-from-env: PDO connection is environment-driven."""
import argparse
import re
import sys
from pathlib import Path

SECRET_RE = re.compile(r"(password|passwd|pwd|secret)\s*[=:>]+\s*['\"]([^'\"]{8,})['\"]", re.I)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--config", default="config/Database.php")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: the PDO connection is a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    config = root / args.config
    if not config.is_file():
        candidates = sorted((root / "config").glob("*.php")) if (root / "config").is_dir() else []
        config = next((p for p in candidates if "PDO" in p.read_text(encoding="utf-8")), None)
        if config is None:
            print(f"FAIL: PDO configuration not found under {root}/config")
            return 1
    text = config.read_text(encoding="utf-8")
    failures = []
    if "PDO" not in text:
        failures.append(f"{config.relative_to(root)}: no PDO usage")
    if "getenv(" not in text:
        failures.append(f"{config.relative_to(root)}: connection is not environment-driven")
    for i, line in enumerate(text.splitlines(), 1):
        if SECRET_RE.search(line) and "getenv(" not in line:
            failures.append(f"{config.relative_to(root)}:{i}: literal credential")
    if failures:
        for item in failures:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} findings)")
        return 1
    print("PASS: PDO connection is environment-driven")
    return 0


if __name__ == "__main__":
    sys.exit(main())
