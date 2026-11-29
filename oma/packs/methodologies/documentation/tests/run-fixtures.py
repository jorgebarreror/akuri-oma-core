#!/usr/bin/env python3
"""Fixtures for the documentation gate.

Covers two hard norms that regressed before:

1. `sketch: none` (N08) — valid only when `frontend-visual` is NOT in `layers`.
2. Local rules (N10) — a `<corpus>/../rules/rules.yaml` is discovered from a transversal
   and its `required-frontmatter` is enforced.

The cases are built from the bundled example transversal in a temp dir; the example is
never edited.

Exit 0 when every case matches its expected verdict.
"""

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
PACK = HERE.parent
GATE = PACK / "tools/check-transversal.py"
EXAMPLE = PACK / "examples/example-app/.akuri/docs/epics/gestion-autenticacion/transversal-login.md"

SKETCH_LINE = re.compile(r"(?im)^\s*-\s*\*\*sketch:\*\*.*$")
LAYERS_LINE = re.compile(r"(?im)^layers:.*$")
IDIOMA_LINE = re.compile(r"(?im)^idioma:.*$")

NO_LAYER = "descripcion reglas persistencia backend frontend-logica experiencias-visuales trazabilidad"
WITH_LAYER = (
    "descripcion reglas persistencia backend frontend-logica frontend-visual "
    "experiencias-visuales trazabilidad"
)


def build_case(root: Path, name: str, keep_layer: bool, local_rules: bool, drop_idioma: bool) -> Path:
    case = root / name
    case.mkdir()
    rules = EXAMPLE.parent / "rules"
    if rules.is_dir():
        shutil.copytree(rules, case / "rules")
    elif local_rules:
        (case / "rules").mkdir()
    if local_rules:
        (case / "rules/rules.yaml").write_text(
            "schemaVersion: 1\nproject: fixture\nrequired-frontmatter: [idioma]\n",
            encoding="utf-8",
        )
    text = EXAMPLE.read_text(encoding="utf-8")
    text = LAYERS_LINE.sub(f"layers: {WITH_LAYER if keep_layer else NO_LAYER}", text)
    text = SKETCH_LINE.sub("- **sketch:** none", text)
    if drop_idioma:
        text = IDIOMA_LINE.sub("", text)
    target = case / "transversal-none.md"
    target.write_text(text, encoding="utf-8")
    return target


def main() -> int:
    if not EXAMPLE.is_file():
        print(f"FAIL: example transversal not found: {EXAMPLE}")
        return 1
    cases = [
        # name, keep frontend-visual layer, local rules dir, drop idioma, expected exit
        ("sketch-none", False, False, False, 0),
        ("sketch-none-with-layer", True, False, False, 1),
        ("local-required-present", False, True, False, 0),
        ("local-required-missing", False, True, True, 1),
    ]
    fails = 0
    with tempfile.TemporaryDirectory() as tmp:
        for name, keep_layer, local_rules, drop_idioma, expected in cases:
            target = build_case(Path(tmp), name, keep_layer, local_rules, drop_idioma)
            proc = subprocess.run(
                [sys.executable, str(GATE), "--path", str(target)],
                capture_output=True,
                text=True,
                cwd=target.parent,
            )
            ok = proc.returncode == expected
            print(f"{'PASS' if ok else 'FAIL'} {name} -> exit {proc.returncode} (want {expected})")
            if not ok:
                print((proc.stdout or proc.stderr).strip())
            fails += 0 if ok else 1
    print(f"{len(cases) - fails}/{len(cases)} fixtures OK")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
