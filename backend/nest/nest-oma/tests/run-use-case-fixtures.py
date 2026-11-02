#!/usr/bin/env python3
"""Fixtures for use-case-organization: feature modules must group; infra modules are skipped."""
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
GATE = HERE.parent / "rules/structure/use-case-organization/deterministic/check-use-case-organization.py"
CASES = [("cases/valid", 0), ("cases/loose", 1), ("cases/shared-loose", 0)]
fails = 0
for case, expected in CASES:
    proc = subprocess.run(
        [sys.executable, str(GATE), "--path", str(HERE / case)],
        capture_output=True, text=True,
    )
    ok = proc.returncode == expected
    print(f"{'PASS' if ok else 'FAIL'} {case} -> {proc.returncode} (want {expected})")
    fails += 0 if ok else 1
print(f"{len(CASES) - fails}/{len(CASES)} fixtures OK")
sys.exit(1 if fails else 0)
