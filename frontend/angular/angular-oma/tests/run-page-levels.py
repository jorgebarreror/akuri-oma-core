#!/usr/bin/env python3
"""Fixture: the page constructor must emit ONLY what the declared level requires.

Guards the regression this patch fixes: `build-page.ts` used to scaffold the deep anatomy
(business/ + sections/ + integrators/) for every page, so a page declared VL1 could never pass
`page-conformance-declared` — the pack contradicted itself.

Checks, per case:
  1. the emitted anatomy matches the level (directories present/absent);
  2. the generated page passes the gates that judge that anatomy.

Usage: python3 tests/run-page-levels.py
Exit:  0 = all cases ok, 1 = a case failed
"""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
PACK = HERE.parent
TOOLS = PACK / "02-mechanisms/page/angular-akuri-oma-page"
BUILD = TOOLS / "how-to/cross-cutting/how-to-create-page/tools/build-page.ts"

GATES = {
    "page-container-single": PACK / "rules/structure/page-container-single/deterministic/check-page-container-single.py",
    "page-composition": PACK / "rules/structure/page-composition/deterministic/check-page-composition.py",
    "page-conformance-declared": PACK / "rules/structure/page-conformance-declared/deterministic/check-page-conformance-declared.py",
    "no-http-client-in-page": PACK / "rules/architecture/no-http-client-in-page/deterministic/check-no-http-client-in-page.py",
}

# name, view, function, expected anatomy
CASES = [
    ("simple", "VL1", "FL0", {"business": False, "sections": False, "integrators": False}),
    ("standard", "VL1", "FL1", {"business": True, "sections": False, "integrators": False}),
    ("rich", "VL3", "FL1", {"business": True, "sections": True, "integrators": True}),
]

fails = 0


def check(label: str, ok: bool, detail: str = "") -> None:
    global fails
    print(f"{'PASS' if ok else 'FAIL'} {label}{(' — ' + detail) if detail and not ok else ''}")
    if not ok:
        fails += 1


def main() -> int:
    work = Path(tempfile.mkdtemp(prefix="oma-page-levels-"))
    try:
        for name, view, fn, expected in CASES:
            proc = subprocess.run(
                ["npx", "ts-node", str(BUILD), "--root", str(work), "--page", name,
                 "--view", view, "--function", fn],
                cwd=str(TOOLS), capture_output=True, text=True,
            )
            check(f"build {name} ({view}/{fn})", proc.returncode == 0, proc.stderr[-300:])
            if proc.returncode != 0:
                continue

            page = work / name
            for folder, wanted in expected.items():
                exists = (page / folder).is_dir()
                check(f"{name}: {folder} {'present' if wanted else 'absent'}",
                      exists == wanted, f"exists={exists}")

            for gate_name, gate in GATES.items():
                run = subprocess.run(
                    [sys.executable, str(gate), "--action=audit", f"--path={page}"],
                    capture_output=True, text=True,
                )
                check(f"{name}: {gate_name}", run.returncode == 0, run.stdout.strip()[-300:])
    finally:
        shutil.rmtree(work, ignore_errors=True)

    total = len(CASES)
    print(f"\n{'PASS' if fails == 0 else 'FAIL'}: {total} level cases · {fails} failure(s)")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
