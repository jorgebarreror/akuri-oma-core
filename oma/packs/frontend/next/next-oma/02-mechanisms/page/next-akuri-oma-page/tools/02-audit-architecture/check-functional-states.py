#!/usr/bin/env python3
"""check-functional-states — a data-driven page declares its functional states.

A page with a data layer must handle, in its code, at least one of the functional states
(loading · empty · error). Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))
from gate import emit, read_all  # noqa: E402

STATES = re.compile(r"\b(loading|empty|error|isEmpty|isLoading|isError|errorBanner)\b", re.I)


def main() -> int:
    ap = argparse.ArgumentParser(description="A data-driven page declares functional states.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    root = Path(args.page_root)
    has_data = any(root.rglob("*.data.ts")) or any(root.rglob("*.data.tsx"))
    if not has_data:
        return emit("functional-states", [])
    if not any(STATES.search(t) for t in read_all(root).values()):
        return emit("functional-states", ["a data-driven page must handle loading/empty/error"])
    return emit("functional-states", [])


if __name__ == "__main__":
    sys.exit(main())
