#!/usr/bin/env python3
"""GATE php-csrf-on-post: every web POST route declares CSRF middleware."""
import argparse
import re
import sys
from pathlib import Path

POST_RE = re.compile(r"->post\s*\(\s*['\"]([^'\"]+)['\"]")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: CSRF is a route invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    routes = root / "public" / "index.php"
    if not routes.is_file():
        print(f"FAIL: public/index.php not found under {root}")
        return 1
    failures = []
    checked = 0
    for i, line in enumerate(routes.read_text(encoding="utf-8").splitlines(), 1):
        match = POST_RE.search(line)
        if not match:
            continue
        path = match.group(1)
        if path.startswith("/api/"):
            continue
        checked += 1
        if "CsrfMiddleware" not in line:
            failures.append(f"public/index.php:{i}: POST {path} has no CsrfMiddleware")
    if failures:
        for item in failures:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} routes)")
        return 1
    print(f"PASS: {checked} web POST routes declare CSRF middleware")
    return 0


if __name__ == "__main__":
    sys.exit(main())
