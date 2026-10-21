#!/usr/bin/env python3
"""GATE for rule: area-role-named (Next.js).

Containers of kind "area" use a canonical role name
(header · aside · body · footer · nav · main). Exit: 0 PASS; 1 FAIL.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "tools" / "lib"))
from rulegate import emit, read_all  # noqa: E402

AREA_NAMES = {"header", "aside", "body", "footer", "nav", "main"}
TAG_RE = re.compile(r"<DsContainer\b([^>]*?)/?>", re.DOTALL)


def main() -> int:
    ap = argparse.ArgumentParser(description="Gate for rule: area-role-named")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if args.action in ("create", "fix"):
        return emit("area-role-named", [])
    if not root.exists():
        return 2
    scope = root if root.is_dir() else root.parent
    failures = []
    for p, t in read_all(scope, suffixes=(".tsx", ".jsx")).items():
        for attrs in TAG_RE.findall(t):
            if not re.search(r"""kind\s*=\s*["']area["']""", attrs):
                continue
            m = re.search(r"""name\s*=\s*["']([^"']+)["']""", attrs)
            if not m:
                failures.append(f"{p.name}: area without name= — declare the role")
            elif m.group(1).lower() not in AREA_NAMES:
                failures.append(f"{p.name}: area '{m.group(1)}' is not canonical ({' · '.join(sorted(AREA_NAMES))})")
    return emit("area-role-named", failures)


if __name__ == "__main__":
    sys.exit(main())
