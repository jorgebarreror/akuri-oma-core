#!/usr/bin/env python3
"""check-no-raw-img — images use the framework image component, never raw <img>.

Reads the design contract (ds.contract.json) for the expected component.

Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))
from gate import contract, emit, read_all  # noqa: E402

HERE = Path(__file__).resolve().parent


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit raw <img> usage.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    c = contract(HERE)
    texts = read_all(Path(args.page_root))
    tag = c["images"]["forbiddenTag"]
    component = c["images"]["component"]
    failures = [f"{p.name}: '{tag}' — use {component}" for p, t in texts.items() if tag in t]
    return emit("no-raw-img", failures)


if __name__ == "__main__":
    sys.exit(main())
