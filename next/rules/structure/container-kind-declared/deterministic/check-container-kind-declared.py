#!/usr/bin/env python3
"""GATE for rule: container-kind-declared (Next.js).

Every DsContainer declares its `kind` (the composition is explicit, never inferred).
Exit: 0 PASS; 1 FAIL.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "tools" / "lib"))
from rulegate import emit, read_all  # noqa: E402

TAG_RE = re.compile(r"<DsContainer\b([^>]*)>", re.DOTALL)


def main() -> int:
    ap = argparse.ArgumentParser(description="Gate for rule: container-kind-declared")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if args.action in ("create", "fix"):
        return emit("container-kind-declared", [])
    if not root.exists():
        return 2
    scope = root if root.is_dir() else root.parent
    failures = []
    for p, t in read_all(scope, suffixes=(".tsx", ".jsx")).items():
        for attrs in TAG_RE.findall(t):
            if not re.search(r"kind\s*=", attrs):
                failures.append(f"{p.name}: <DsContainer> without kind= — the kind is required")
                break
    return emit("container-kind-declared", failures)


if __name__ == "__main__":
    sys.exit(main())
