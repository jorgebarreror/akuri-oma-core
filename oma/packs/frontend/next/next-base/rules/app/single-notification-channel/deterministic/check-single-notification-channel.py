#!/usr/bin/env python3
"""GATE for rule: single-notification-channel (Next.js).

The app notifies through ONE channel (the design-system notification component). Native
browser dialogs (`alert(`, `confirm(`, `prompt(`) are forbidden.
Exit: 0 PASS; 1 FAIL.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "tools" / "lib"))
from rulegate import emit, read_all  # noqa: E402

NATIVE_RE = re.compile(r"\b(alert|confirm|prompt)\s*\(")


def main() -> int:
    ap = argparse.ArgumentParser(description="Gate for rule: single-notification-channel")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if args.action in ("create", "fix"):
        return emit("single-notification-channel", [])
    if not root.exists():
        return 2
    scope = root if root.is_dir() else root.parent
    failures = []
    for p, t in read_all(scope).items():
        m = NATIVE_RE.search(t)
        if m:
            failures.append(f"{p.name}: native '{m.group(1)}()' — use the single DS notification channel")
    return emit("single-notification-channel", failures)


if __name__ == "__main__":
    sys.exit(main())
