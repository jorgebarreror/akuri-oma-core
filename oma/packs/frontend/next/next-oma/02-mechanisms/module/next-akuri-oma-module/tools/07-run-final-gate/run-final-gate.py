#!/usr/bin/env python3
"""run-final-gate — run EVERY module gate and aggregate the verdict.

Entry: --module-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import subprocess
import sys
from pathlib import Path

TOOLS = Path(__file__).resolve().parents[1]
GATES = [
    "01-audit-support/check-path-exists.py",
    "01-audit-support/check-not-empty.py",
    "01-audit-shape/check-reserved-names.py",
    "02-audit-segment/check-segment-shape.py",
    "02-audit-routes/check-route-files.py",
    "02-audit-routes/check-naming-consistency.py",
    "03-audit-pages/check-pages-wired.py",
    "03-audit-pages/check-page-anatomy.py",
    "04-audit-shared/check-no-escape-imports.py",
    "04-audit-shared/check-shared-barrel.py",
    "05-audit-layouts/check-layout-embedding.py",
    "05-audit-layouts/check-layout-no-data.py",
    "06-audit-docs/check-readme.py",
    "06-audit-docs/check-info-canonical.py",
    "08-run-unit-tests/check-test-runner.py",
]


def main() -> int:
    ap = argparse.ArgumentParser(description="Run the Akuri-OMA Next.js module gates (final).")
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
    print(f"{'PASS' if failed == 0 else 'FAIL'}: [run-final-gate] fail={failed}")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
