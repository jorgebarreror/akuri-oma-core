#!/usr/bin/env python3
"""run-module — run the module shape gates and aggregate the verdict.

Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import subprocess
import sys
from pathlib import Path

TOOLS = Path(__file__).resolve().parents[1]  # tools/
GATES = [
    "01-audit-shape/check-reserved-names.py",
    "02-audit-segment/check-segment-shape.py",
    "03-audit-pages/check-pages-wired.py",
    "04-audit-shared/check-no-escape-imports.py",
]


def main() -> int:
    ap = argparse.ArgumentParser(description="Run the Akuri-OMA Next.js module gates.")
    ap.add_argument("--module-root", required=True)
    args = ap.parse_args()

    failed = 0
    for gate in GATES:
        proc = subprocess.run(
            [sys.executable, str(TOOLS / gate), "--module-root", args.module_root],
            capture_output=True, text=True,
        )
        sys.stdout.write(proc.stdout)
        if proc.stderr:
            sys.stderr.write(proc.stderr)
        if proc.returncode != 0:
            failed += 1
    print(f"{'PASS' if failed == 0 else 'FAIL'}: [run-module] fail={failed}")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
