#!/usr/bin/env python3
"""GATE for rule: dart-filename-snake-case (Flutter).

In Dart/Flutter every source file basename is `lower_snake_case`. One thing in three
flavors. Mirrors the Angular `component-filename-kebab-case` concern in its own
technology; the two never mix.
"""

import argparse
import re
import sys
from pathlib import Path

SNAKE = re.compile(r"^[a-z][a-z0-9]*(_[a-z0-9]+)*$")
SKIP_DIRS = ("node_modules", ".dart_tool", "build", ".git")


def is_snake(name: str) -> bool:
    return bool(SNAKE.match(name.split(".")[0]))


def files(root: Path):
    return [p for p in root.rglob("*.dart") if p.is_file() and not any(s in p.parts for s in SKIP_DIRS)]


def main() -> int:
    ap = argparse.ArgumentParser(description="Dart file basename must be snake_case.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()

    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    bad = [p for p in files(root) if not is_snake(p.name)]
    if bad:
        for p in bad:
            print(f"FAIL: not snake_case: {p}")
        return 1
    print("PASS: every *.dart basename is snake_case")
    return 0


if __name__ == "__main__":
    sys.exit(main())
