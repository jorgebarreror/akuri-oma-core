#!/usr/bin/env python3
"""GATE mvc-service-layer: services do not render, echo or read request globals."""
import argparse
import re
import sys
from pathlib import Path

BAD_RE = re.compile(
    r"\becho\b|\bprint\s*\(|View::render|Response::|"
    r"\$_GET\b|\$_POST\b|\$_REQUEST\b"
)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--path", default=".")
    ap.add_argument("--services", default="src/Services")
    ap.add_argument("--ext", default=".php")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = ap.parse_args()
    if args.action in ("create", "fix"):
        print("PASS: service boundaries are a source invariant; nothing to generate")
        return 0
    root = Path(args.path).resolve()
    folder = root / args.services
    if not folder.is_dir():
        print(f"FAIL: services folder not found: {args.services}")
        return 1
    failures = []
    for path in sorted(folder.rglob(f"*{args.ext}")):
        for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if BAD_RE.search(line):
                failures.append(f"{path.relative_to(root)}:{i}: {line.strip()[:90]}")
    if failures:
        for item in failures[:50]:
            print(f"FAIL: {item}")
        print(f"RESULT: FAIL ({len(failures)} findings)")
        return 1
    print("PASS: services do not render or read request globals")
    return 0


if __name__ == "__main__":
    sys.exit(main())
