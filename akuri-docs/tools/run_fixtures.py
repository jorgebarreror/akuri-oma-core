#!/usr/bin/env python3
"""Exercise akuri-docs deterministically with a throwaway fixture.

Usage:
  python3 run_fixtures.py
Exit 0 when the gate accepts a valid fixture and rejects a broken one.
"""
from __future__ import annotations

import base64
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
TOOLS = HERE
PNG = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9Zl1sAAAAASUVORK5CYII="
)


def run(*args: str) -> int:
    result = subprocess.run([sys.executable, *args], capture_output=True, text=True)
    return result.returncode


def main() -> int:
    work = Path(tempfile.mkdtemp(prefix="akuri-docs-fixture-"))
    try:
        assert run(str(TOOLS / "scaffold.py"), "--repo", str(work), "--project", "FIXTURE", "--manuals", "usuario") == 0
        image = work / "manuals/latest/usuario/img/01-referencia.png"
        image.write_bytes(PNG)
        ok_exit = run(str(TOOLS / "check-docs.py"), "--repo", str(work))
        if ok_exit != 0:
            print(f"FAIL: el fixture válido devolvió {ok_exit}")
            return 1
        chapter = work / "manuals/latest/usuario/md/01-capitulo.md"
        chapter.unlink()
        bad_exit = run(str(TOOLS / "check-docs.py"), "--repo", str(work))
        if bad_exit != 1:
            print(f"FAIL: el fixture roto devolvió {bad_exit}, se esperaba 1")
            return 1
        print("FIXTURES: PASS")
        return 0
    finally:
        shutil.rmtree(work, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())
