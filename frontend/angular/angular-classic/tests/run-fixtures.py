#!/usr/bin/env python3
"""Fixtures for angular-classic: run the gates against valid/invalid mini trees."""
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
RULES = HERE.parent / "rules"
GATES = {
    "feature-layout": RULES / "structure/classic-feature-layout/deterministic/check-classic-feature-layout.py",
    "service-owns-http": RULES / "architecture/classic-service-owns-http/deterministic/check-classic-service-owns-http.py",
    "no-oma-anatomy": RULES / "drift/no-oma-anatomy/deterministic/check-no-oma-anatomy.py",
}
CASES = [
    ("feature-layout", "cases/valid", 0),
    ("feature-layout", "cases/oma-anatomy", 1),
    ("service-owns-http", "cases/valid", 0),
    ("service-owns-http", "cases/http-in-component", 1),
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
