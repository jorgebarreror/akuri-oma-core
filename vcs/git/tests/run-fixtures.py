#!/usr/bin/env python3
"""Fixtures for the git pack: run check-commit-msg.py against valid/invalid cases."""
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
GATE = HERE.parent / "rules" / "commits" / "conventional-commit-message" / "deterministic" / "check-commit-msg.py"
CASES = [(HERE / "cases" / "valid" / "message.txt", 0), (HERE / "cases" / "invalid" / "message.txt", 1)]

fails = 0
for path, expected in CASES:
    proc = subprocess.run([sys.executable, str(GATE), "--file", str(path)], capture_output=True, text=True)
    ok = proc.returncode == expected
    print(f"{'PASS' if ok else 'FAIL'} {path.name} -> {proc.returncode} (want {expected})")
    fails += 0 if ok else 1
print(f"{len(CASES) - fails}/{len(CASES)} fixtures OK")
sys.exit(1 if fails else 0)
