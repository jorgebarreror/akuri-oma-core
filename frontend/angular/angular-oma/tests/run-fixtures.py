#!/usr/bin/env python3
"""Fixtures for angular-oma: run the drift gate against valid/classic mini trees."""
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
GATE = HERE.parent / "rules/drift/no-classic-feature-shell/deterministic/check-no-classic-feature-shell.py"
CASES = [
    ("cases/valid", 0),
    ("cases/classic-shell", 1),
]
fails = 0
for case, expected in CASES:
    proc = subprocess.run([sys.executable, str(GATE), "--path", str(HERE / case)],
                          capture_output=True, text=True)
    ok = proc.returncode == expected
    print(f"{'PASS' if ok else 'FAIL'} no-classic-feature-shell {case} -> {proc.returncode} (want {expected})")
    fails += 0 if ok else 1
print(f"{len(CASES)-fails}/{len(CASES)} fixtures OK")
sys.exit(1 if fails else 0)
