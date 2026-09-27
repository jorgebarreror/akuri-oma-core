#!/usr/bin/env python3
"""A2 corpus gate.

Runs the A1 document gates (frontmatter/doc-type contract, CHAPTER/SECTION
structure, GRAMMAR) over this repository, so A2 conformance is enforceable and
stays conformed — not merely achieved once.

The A1 root is located from AKURI_OMA_A1 (default: the sibling akuri-oma-system).

Usage:
    python3 tools/check-corpus.py

Exit:
    0 -> PASS (every document conforms)
    1 -> FAIL (at least one document failed a gate)
    2 -> invalid entry condition (A1 gate not found)
"""

import os
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
A1 = Path(os.environ.get("AKURI_OMA_A1", "/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-system"))
GATE = A1 / "02-how-to" / "how-to-write-a-document" / "tools" / "check-corpus.py"


def main() -> int:
    if not GATE.exists():
        print(f"FAIL: A1 gate not found: {GATE}")
        print("      set AKURI_OMA_A1 to the akuri-oma-system root")
        return 2
    proc = subprocess.run([sys.executable, str(GATE), "--root", str(REPO)])
    return proc.returncode


if __name__ == "__main__":
    sys.exit(main())
