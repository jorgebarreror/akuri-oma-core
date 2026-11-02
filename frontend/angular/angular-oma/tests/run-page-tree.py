#!/usr/bin/env python3
"""Fixture: `page-conformance-declared` evaluates PER PAGE, also when given a tree.

Regression this locks: the gate used to take the first `*.page.ts` of the tree and check
its declaration against the tree root, so a module with one VL3 page plus VL1 pages failed
even when every page was correct.

Usage: python3 tests/run-page-tree.py
Exit:  0 = all cases ok, 1 = a case failed
"""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
PACK = HERE.parent
GATE = PACK / "rules/structure/page-conformance-declared/deterministic/check-page-conformance-declared.py"

RICH = """/**
 * @akuri-page
 * page: rich
 * view: VL3 — per-size integrators
 * function: FL1 — page logic
 * sections: hero
 */
export class RichPage {}
"""

SIMPLE = """/**
 * @akuri-page
 * page: simple
 * view: VL1 — single file
 * function: FL0 — static
 */
export class SimplePage {}
"""

BROKEN = """/**
 * @akuri-page
 * page: broken
 * view: VL3 — per-size integrators
 * function: FL1 — page logic
 */
export class BrokenPage {}
"""


def build(root: Path, name: str, page: str, *, integrators: bool = False,
          sections: bool = False, state: bool = False) -> Path:
    page_dir = root / name
    page_dir.mkdir(parents=True)
    (page_dir / f"{name}.page.ts").write_text(page, encoding="utf-8")
    if integrators:
        (page_dir / "integrators").mkdir()
        (page_dir / "integrators/a.integrator.ts").write_text("export class A {}\n", encoding="utf-8")
    if sections:
        (page_dir / "sections").mkdir()
        (page_dir / "sections/hero.section.ts").write_text("export class Hero {}\n", encoding="utf-8")
    if state:
        (page_dir / "business/state").mkdir(parents=True)
        (page_dir / f"business/state/{name}.state.service.ts").write_text("export class S {}\n", encoding="utf-8")
    return page_dir


def run(target: Path) -> int:
    return subprocess.run(
        [sys.executable, str(GATE), "--action=audit", f"--path={target}"],
        capture_output=True, text=True,
    ).returncode


def main() -> int:
    fails = 0
    with tempfile.TemporaryDirectory(prefix="oma-page-tree-") as tmp:
        root = Path(tmp)
        good = root / "good"
        bad_root = root / "bad-root"
        build(good, "aaa-rich", RICH, integrators=True, sections=True, state=True)
        build(good, "zzz-simple", SIMPLE)
        build(bad_root, "bad", BROKEN)

        checks = [
            ("tree with a correct VL3 + VL1 passes", run(good), 0),
            ("single VL1 page passes", run(good / "zzz-simple"), 0),
            ("VL3 without integrators fails", run(bad_root), 1),
        ]
        for label, rc, expected in checks:
            ok = rc == expected
            print(f"{'PASS' if ok else 'FAIL'} {label} -> exit {rc} (want {expected})")
            fails += 0 if ok else 1
    print(f"\n{'PASS' if fails == 0 else 'FAIL'}: 3 tree cases · {fails} failure(s)")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
