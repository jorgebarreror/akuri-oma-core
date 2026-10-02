#!/usr/bin/env python3
"""run-endpoints — run the endpoint gates and aggregate the verdict.
Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage."""
import argparse
import subprocess
import sys
from pathlib import Path

TOOLS = Path(__file__).resolve().parents[1]
GATES = ["01-locate-page/check-locate-page.py", "02-audit/check-endpoint-contract.py"]


def main() -> int:
    ap = argparse.ArgumentParser(description="Run the page endpoint gates.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    failed = 0
    for gate in GATES:
        proc = subprocess.run([sys.executable, str(TOOLS / gate), "--page-root", args.page_root], capture_output=True, text=True)
        sys.stdout.write(proc.stdout)
        if proc.stderr:
            sys.stderr.write(proc.stderr)
        if proc.returncode != 0:
            failed += 1
    print(f"{'PASS' if failed == 0 else 'FAIL'}: [run-endpoints] fail={failed}")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
