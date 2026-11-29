#!/usr/bin/env python3
"""run-page — run the page gates by domain and aggregate the verdict.

ÁREA A (structure) and ÁREA B (design) never merge: each gate reports its own findings,
and this runner reports one verdict per requested domain.

Entry: --page-root <dir> [--domain structure|design|both].
Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import subprocess
import sys
from pathlib import Path

TOOLS = Path(__file__).resolve().parents[1]  # tools/
GATES = {
    "structure": [
        "01-locate-page/check-locate-page.py",
        "02-audit-architecture/check-page-shape.py",
        "02-audit-architecture/check-no-client-fetch-in-page.py",
        "02-audit-architecture/check-section-architecture.py",
        "02-audit-architecture/check-state-business.py",
        "02-audit-architecture/check-functional-states.py",
        "02-audit-architecture/check-spec-drift.py",
    ],
    "design": [
        "03-audit-design/check-semantic-tokens.py",
        "03-audit-design/check-no-raw-img.py",
        "03-audit-design/check-component-usage.py",
        "03-audit-design/check-no-hardcode.py",
    ],
}


def main() -> int:
    ap = argparse.ArgumentParser(description="Run the Akuri-OMA Next.js page gates.")
    ap.add_argument("--page-root", required=True)
    ap.add_argument("--domain", default="both", choices=["structure", "design", "both"])
    args = ap.parse_args()

    domains = ["structure", "design"] if args.domain == "both" else [args.domain]
    failed = 0
    for domain in domains:
        for gate in GATES[domain]:
            proc = subprocess.run(
                [sys.executable, str(TOOLS / gate), "--page-root", args.page_root],
                capture_output=True, text=True,
            )
            sys.stdout.write(proc.stdout)
            if proc.stderr:
                sys.stderr.write(proc.stderr)
            if proc.returncode != 0:
                failed += 1
    print(f"{'PASS' if failed == 0 else 'FAIL'}: [run-page] ({args.domain}) fail={failed}")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
