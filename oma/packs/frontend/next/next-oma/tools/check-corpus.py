#!/usr/bin/env python3
"""Pack gate: runs the A1 document gates (frontmatter/doc-type contract, CHAPTER/SECTION
structure, GRAMMAR) over THIS pack, so a technology pack keeps the same conformance as A2.

A1 root via AKURI_OMA_A1 (default: the sibling akuri-oma-system).
Exit: 0 PASS; 1 FAIL; 2 A1 gate not found.
"""

import os
import subprocess
import sys
from pathlib import Path

PACK = Path(__file__).resolve().parent.parent
def _default_a1() -> Path:
    for parent in Path(__file__).resolve().parents:
        if parent.name == "packs":
            return parent.parent / "system"
    return Path.cwd() / "oma" / "system"


A1 = Path(os.environ.get("AKURI_OMA_A1", str(_default_a1())))
GATE = A1 / "02-how-to" / "how-to-write-a-document" / "tools" / "check-corpus.py"


def main() -> int:
    if not GATE.exists():
        print(f"FAIL: A1 gate not found: {GATE}")
        print("      set AKURI_OMA_A1 to the akuri-oma-system root")
        return 2
    return subprocess.run([
        sys.executable, str(GATE), "--root", str(PACK),
        "--exclude", "99-references/instance-boilerplate/files",
        "--exclude", "02-mechanisms/design/design-system/design/docs",
    ]).returncode


if __name__ == "__main__":
    sys.exit(main())
