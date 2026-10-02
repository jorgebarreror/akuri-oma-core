#!/usr/bin/env python3
"""GATE for rule: ds-tokens-only (Next.js).

No raw colors: every visual value is a semantic token. Exit: 0 PASS; 1 FAIL.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "tools" / "lib"))
from rulegate import emit, read_all  # noqa: E402

HEX_RE = re.compile(r"#[0-9a-fA-F]{3,8}")
COLOR_FNS = ["rgb(", "rgba(", "hsl(", "oklch("]
EXEMPT = {"#FFFFFF", "#000000"}


def main() -> int:
    ap = argparse.ArgumentParser(description="Gate for rule: ds-tokens-only")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if args.action in ("create", "fix"):
        return emit("ds-tokens-only", [])
    if not root.exists():
        return 2
    scope = root if root.is_dir() else root.parent
    failures = []
    for p, t in read_all(scope).items():
        for m in HEX_RE.finditer(t):
            if m.group(0).upper() not in EXEMPT:
                failures.append(f"{p.name}: raw color {m.group(0)} — use a token")
        for fn in COLOR_FNS:
            if fn in t:
                failures.append(f"{p.name}: raw color function '{fn}' — use a token")
    return emit("ds-tokens-only", failures)


if __name__ == "__main__":
    sys.exit(main())
