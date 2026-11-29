#!/usr/bin/env python3
"""GATE for rule: page-container-single (Next.js).

Exactly one container of kind "page" (the page canvas). Exit: 0 PASS; 1 FAIL.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "tools" / "lib"))
from rulegate import emit, read_all  # noqa: E402

PAGE_KIND_RE = re.compile(r"""kind\s*=\s*["']page["']""")


def main() -> int:
    ap = argparse.ArgumentParser(description="Gate for rule: page-container-single")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if args.action in ("create", "fix"):
        return emit("page-container-single", [])
    if not root.exists():
        return 2
    scope = root if root.is_dir() else root.parent
    texts = read_all(scope, suffixes=(".tsx", ".jsx"))
    total = sum(len(PAGE_KIND_RE.findall(t)) for t in texts.values())
    failures = []
    if total == 0:
        failures.append('no container of kind "page" (the page canvas is missing)')
    elif total > 1:
        failures.append(f'{total} containers of kind "page" — exactly one is allowed')
    return emit("page-container-single", failures)


if __name__ == "__main__":
    sys.exit(main())
