#!/usr/bin/env python3
"""check-audit.py — valida un run de akuri-browser-audit.

Comprueba que el informe y el result.json son coherentes, que el commit está
pineado, que cada AC tiene paso, que los artefactos existen con su sha256 y que
el informe no filtra credenciales.

Uso: python3 tools/check-audit.py <run-dir> [--allow-dirty]
Salida: 0 válido, 1 inválido, 2 faltan archivos.
"""
import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

SECRET_PATTERNS = [
    re.compile(r"token=[A-Za-z0-9_\-\.]{12,}"),
    re.compile(r"Bearer\s+[A-Za-z0-9_\-\.]{12,}"),
    re.compile(r"password\s*[:=]\s*\S{4,}", re.I),
]


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("run", help="directorio del run (contiene result.json)")
    parser.add_argument("--allow-dirty", action="store_true")
    args = parser.parse_args()

    root = Path(args.run)
    result_path = root / "result.json"
    spec_path = root / "spec.json"
    if not result_path.is_file() or not spec_path.is_file():
        print(f"FAIL C00: faltan result.json o spec.json en {root}")
        return 2

    try:
        result = json.loads(result_path.read_text(encoding="utf-8"))
        spec = json.loads(spec_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        print(f"FAIL C01: JSON inválido: {exc}")
        return 1

    fails = []
    warns = []
    verdict = result.get("verdict")
    exit_code = result.get("exitCode")

    expected = {"PASS": 0, "FAIL": 1, "BLOCKED": 2}.get(verdict)
    if expected is None:
        fails.append(f"C02: verdict inválido {verdict!r}")
    elif exit_code != expected:
        fails.append(f"C02: verdict {verdict} != exitCode {exit_code}")

    if verdict == "PASS":
        if not result.get("commit"):
            fails.append("C03: PASS sin commit")
        if result.get("dirty") and not args.allow_dirty:
            fails.append("C03: PASS con árbol sucio")

    if result.get("specHash") != sha256(spec_path):
        fails.append("C04: specHash no coincide con spec.json")

    acs = {str(a) for a in spec.get("acs", [])}
    steps = result.get("steps", [])
    step_acs = {str(s.get("ac")) for s in steps if s.get("ac")}
    if acs and acs - step_acs:
        fails.append(f"C05: AC sin paso: {sorted(acs - step_acs)}")
    for s in steps:
        if not s.get("ac"):
            fails.append(f"C05: paso {s.get('id')} sin AC")
    if verdict == "PASS" and acs:
        passed = {str(s.get("ac")) for s in steps if s.get("ac") and s.get("result") == "PASS"}
        if acs - passed:
            fails.append(f"C05: AC sin paso PASS: {sorted(acs - passed)}")

    artifacts = result.get("artifacts", [])
    if not artifacts:
        fails.append("C06: run sin artefactos")
    for art in artifacts:
        p = root / art.get("file", "")
        if not p.is_file():
            fails.append(f"C06: falta artefacto {art.get('file')}")
        elif sha256(p) != art.get("sha256"):
            fails.append(f"C06: sha256 no coincide para {art.get('file')}")

    report = root / f"{result.get('run')}.md"
    if not report.is_file():
        fails.append(f"C07: falta el informe {report.name}")
    else:
        text = report.read_text(encoding="utf-8")
        if verdict and f"verdict: {verdict}" not in text:
            fails.append("C07: el informe no declara el verdict")
        if result.get("commit") and result["commit"] not in text:
            fails.append("C07: el informe no declara el commit")
        for pattern in SECRET_PATTERNS:
            if pattern.search(text):
                fails.append(f"C08: posible secreto en el informe: {pattern.pattern}")
                break

    if not spec.get("cleanup"):
        warns.append("W01: el spec no declara cleanup")

    for fail in fails:
        print(f"FAIL {fail}")
    for warn in warns:
        print(f"WARN {warn}")
    if fails:
        print(f"FAIL: {len(fails)} problema(s)")
        return 1
    print(f"PASS: {result.get('run')} {verdict} (exit {exit_code}), {len(artifacts)} artefacto(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
