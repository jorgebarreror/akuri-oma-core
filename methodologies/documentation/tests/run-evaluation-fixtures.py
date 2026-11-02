#!/usr/bin/env python3
"""Fixtures del gate de evaluación (N11).

Construye un paquete válido en un directorio temporal y lo rompe de cinco formas;
cada caso declara el código de salida esperado. Salida 0 cuando todos coinciden.

Uso: python3 tests/run-evaluation-fixtures.py
"""
from __future__ import annotations

import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
PACK = HERE.parent
GATE = PACK / "tools/check-evaluation.py"
FOLDER = "US-XXX-01 · Una historia de prueba"


def files() -> dict[str, str]:
    return {
        "01-on-course.md": "---\nid: US-XXX-01\n---\n\n# ficha\n",
        "02-protocolo-e2e.md": (
            "---\nstory: US-XXX-01\norden: \"1 de 2 — se ejecuta antes del manual\"\n"
            "exit: \"0 PASS · 1 FAIL · 2 BLOCKED\"\n---\n\n# e2e\n"
        ),
        "03-protocolo-manual.md": (
            "---\nstory: US-XXX-01\ndriver: agente\nexecutor: humano\n"
            "orden: \"2 de 2 — después del automatizado\"\n---\n\n"
            "## Registro de la sesión\n\n| Paso | Resultado | Evidencia | Decisión |\n"
        ),
        "04-veredicto.md": (
            "---\nstory: US-XXX-01\nautomatizado: PASS\nmanual: PASS\nveredicto: PASS\n---\n\n# veredicto\n"
        ),
        "run.mjs": "process.exit(0);\n",
        "evidence/01/result.json": '{"checks":[]}\n',
        "evidence/02/manual-2026-01-01.md": "# evidencia\n\n## Firma\n\n- Quién: alguien\n",
    }


def write(root: Path, content: dict[str, str]) -> Path:
    folder = root / FOLDER
    folder.mkdir(parents=True, exist_ok=True)
    for name, text in content.items():
        target = folder / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text, encoding="utf-8")
    return folder


def run(folder: Path) -> int:
    proc = subprocess.run(
        [sys.executable, str(GATE), "--path", str(folder)],
        capture_output=True,
        text=True,
    )
    return proc.returncode


def main() -> int:
    cases = []

    tmp = Path(tempfile.mkdtemp(prefix="doc-eval-"))
    try:
        base = files()

        folder = write(tmp / "ok", base)
        cases.append(("paquete completo y coherente", run(folder), 0))

        sin_manual = files()
        sin_manual.pop("03-protocolo-manual.md")
        cases.append(("falta el protocolo manual", run(write(tmp / "a", sin_manual)), 1))

        pass_sin_manual = files()
        pass_sin_manual["04-veredicto.md"] = (
            "---\nstory: US-XXX-01\nautomatizado: PASS\nmanual: pending\nveredicto: PASS\n---\n"
        )
        cases.append(("PASS con manual pendiente", run(write(tmp / "b", pass_sin_manual)), 1))

        sin_evidencia = files()
        sin_evidencia.pop("evidence/01/result.json")
        cases.append(("automatizado en PASS sin evidencia", run(write(tmp / "c", sin_evidencia)), 1))

        sin_run = files()
        sin_run.pop("run.mjs")
        cases.append(("automatizado en PASS sin runner", run(write(tmp / "d", sin_run)), 1))

        orden_malo = files()
        orden_malo["03-protocolo-manual.md"] = orden_malo["03-protocolo-manual.md"].replace(
            'orden: "2 de 2 — después del automatizado"', 'orden: "1 de 1"'
        )
        cases.append(("manual sin orden después del e2e", run(write(tmp / "e", orden_malo)), 1))

        nombre_malo = tmp / "f" / "US-XXX-01"
        nombre_malo.mkdir(parents=True)
        for name, text in files().items():
            target = nombre_malo / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(text, encoding="utf-8")
        cases.append(("carpeta sin el encabezado del backlog", run(nombre_malo), 1))

        fails = 0
        for name, got, want in cases:
            ok = got == want
            print(f"{'PASS' if ok else 'FAIL'} {name} → exit {got} (esperado {want})")
            fails += 0 if ok else 1
        print(f"\n{len(cases) - fails}/{len(cases)} fixtures OK")
        return 1 if fails else 0
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())
