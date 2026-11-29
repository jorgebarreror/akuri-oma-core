#!/usr/bin/env python3
"""Fixtures for nest-classic: run the gates against valid/invalid mini trees."""
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
RULES = HERE.parent / "rules"
GATES = {
    "module-layout": RULES / "structure/classic-module-layout/deterministic/check-classic-module-layout.py",
    "service-owns-data": RULES / "architecture/classic-service-owns-data/deterministic/check-classic-service-owns-data.py",
    "no-layered": RULES / "drift/no-layered-folders/deterministic/check-no-layered-folders.py",
    "no-global": RULES / "drift/no-global-layers/deterministic/check-no-global-layers.py",
}
CASES = [
    ("module-layout", "cases/valid", 0),
    ("module-layout", "cases/layered", 1),
    ("service-owns-data", "cases/valid", 0),
    ("service-owns-data", "cases/controller-data", 1),
    ("no-layered", "cases/valid", 0),
    ("no-layered", "cases/layered", 1),
    ("no-global", "cases/valid", 0),
]
fails = 0
for gate, case, expected in CASES:
    proc = subprocess.run([sys.executable, str(GATES[gate]), "--path", str(HERE/case)], capture_output=True, text=True)
    ok = proc.returncode == expected
    print(f"{'PASS' if ok else 'FAIL'} {gate} {case} -> {proc.returncode} (want {expected})")
    fails += 0 if ok else 1
print(f"{len(CASES)-fails}/{len(CASES)} fixtures OK")
sys.exit(1 if fails else 0)
