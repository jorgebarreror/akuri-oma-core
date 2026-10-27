#!/usr/bin/env python3
"""Fixtures for next-classic: run the gates against valid/OMA mini trees."""
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
RULES = HERE.parent / "rules"
GATES = {
    "route-layout": RULES / "structure/classic-route-layout/deterministic/check-classic-route-layout.py",
    "no-oma-anatomy": RULES / "drift/no-oma-anatomy/deterministic/check-no-oma-anatomy.py",
}
CASES = [
    ("route-layout", "cases/valid", 0),
    ("route-layout", "cases/oma-anatomy", 0),
    ("no-oma-anatomy", "cases/valid", 0),
    ("no-oma-anatomy", "cases/oma-anatomy", 1),
]
fails = 0
for gate, case, expected in CASES:
    proc = subprocess.run([sys.executable, str(GATES[gate]), "--path", str(HERE / case)],
                          capture_output=True, text=True)
    ok = proc.returncode == expected
    print(f"{'PASS' if ok else 'FAIL'} {gate} {case} -> {proc.returncode} (want {expected})")
    fails += 0 if ok else 1
print(f"{len(CASES)-fails}/{len(CASES)} fixtures OK")
sys.exit(1 if fails else 0)
