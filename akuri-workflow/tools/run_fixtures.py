#!/usr/bin/env python3
"""Run the manual-protocol gate against every fixture and compare the verdict.

Each fixture is a mini repo root with `.akuri/on-course.md` and a protocol, plus
`expected.json`:

    {"cases": [{"args": [], "exit": 0}, {"args": ["--signed"], "exit": 1}]}

Exit 0 only when every case matches.
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CHECK = ROOT / "check-manual-protocol.py"
FIXTURES = ROOT / "fixtures"


def main() -> int:
    failures = 0
    total = 0
    for fixture in sorted(p for p in FIXTURES.iterdir() if p.is_dir()):
        spec = json.loads((fixture / "expected.json").read_text())
        for case in spec.get("cases", []):
            total += 1
            argv = [sys.executable, str(CHECK), "--repo", str(fixture), *case.get("args", [])]
            result = subprocess.run(argv, capture_output=True, text=True)
            ok = result.returncode == case.get("exit")
            state = "PASS" if ok else "FAIL"
            if not ok:
                failures += 1
            print(f"{state} {fixture.name} {' '.join(case.get('args', [])) or '(default)'} -> {result.returncode}")
    if failures:
        print(f"FAIL: {failures}/{total} case(s) did not match")
        return 1
    print(f"PASS: {total}/{total} case(s) match")
    return 0


if __name__ == "__main__":
    sys.exit(main())
