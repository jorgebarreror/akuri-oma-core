#!/usr/bin/env python3
"""GATE for rule: no-raw-img (Next.js).

Images use next/image, never a raw <img>. Exit: 0 PASS; 1 FAIL.
"""
import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "tools" / "lib"))
from rulegate import emit, read_all  # noqa: E402


def main() -> int:
    ap = argparse.ArgumentParser(description="Gate for rule: no-raw-img")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if args.action in ("create", "fix"):
        return emit("no-raw-img", [])
    if not root.exists():
        return 2
    scope = root if root.is_dir() else root.parent
    failures = [f"{p.name}: '<img' — use next/image" for p, t in read_all(scope).items() if "<img" in t]
    return emit("no-raw-img", failures)


if __name__ == "__main__":
    sys.exit(main())
