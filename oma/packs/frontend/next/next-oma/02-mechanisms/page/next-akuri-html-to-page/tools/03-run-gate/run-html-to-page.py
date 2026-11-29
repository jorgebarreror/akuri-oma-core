#!/usr/bin/env python3
"""run-html-to-page — run the conversion gates and aggregate the verdict.

Entry: --page-root <dir> [--input <file>]. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import subprocess
import sys
from pathlib import Path

TOOLS = Path(__file__).resolve().parents[1]
GATES = [
    ("01-locate-input/check-input.py", ["--page-root", "--input"]),
    ("02-audit/check-proposal.py", ["--page-root"]),
]


def main() -> int:
    ap = argparse.ArgumentParser(description="Run the HTML→page conversion gates.")
    ap.add_argument("--page-root", required=True)
    ap.add_argument("--input", default="")
    args = ap.parse_args()

    failed = 0
    for gate, _ in GATES:
        argv = [sys.executable, str(TOOLS / gate), "--page-root", args.page_root]
        if gate.endswith("check-input.py") and args.input:
            argv += ["--input", args.input]
        proc = subprocess.run(argv, capture_output=True, text=True)
        sys.stdout.write(proc.stdout)
        if proc.stderr:
            sys.stderr.write(proc.stderr)
        if proc.returncode != 0:
            failed += 1
    print(f"{'PASS' if failed == 0 else 'FAIL'}: [run-html-to-page] fail={failed}")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
