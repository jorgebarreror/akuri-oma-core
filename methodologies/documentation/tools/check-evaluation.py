#!/usr/bin/env python3
"""DETERMINISTIC TOOL: doc-check-evaluation (gate, E01..E09).

Valida el paquete de evaluación de UNA historia: los cuatro documentos, la regla de
veredicto y la evidencia que lo sostiene. Es la norma N11 del pack.

Uso:
  python3 tools/check-evaluation.py --path <carpeta de la historia>
  python3 tools/check-evaluation.py --root <carpeta evaluation> [--all]

Exit: 0 PASS · 1 FAIL · 2 BLOCKED (no existe la carpeta o no es un paquete)
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

FILES = {
    "on-course": "01-on-course.md",
    "e2e": "02-protocolo-e2e.md",
    "manual": "03-protocolo-manual.md",
    "verdict": "04-veredicto.md",
}
FOLDER_RE = re.compile(r"^([A-Z]+-[A-Z]+-\d+) · (.+)$")
VERDICT_VALUES = {"PASS", "FAIL", "BLOCKED", "pending"}


def frontmatter(path: Path) -> dict[str, str]:
    text = path.read_text(encoding="utf-8", errors="ignore")
    if not text.startswith("---"):
        return {}
    end = text.find("\n---", 3)
    if end == -1:
        return {}
    out: dict[str, str] = {}
    for line in text[3:end].splitlines():
        m = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if m:
            out[m.group(1)] = m.group(2).strip().strip('"')
    return out


def body(path: Path) -> str:
    text = path.read_text(encoding="utf-8", errors="ignore")
    if not text.startswith("---"):
        return text
    end = text.find("\n---", 3)
    return text[end + 3:] if end != -1 else text


def check_one(folder: Path, expected: str | None = None) -> tuple[list[str], list[str]]:
    fails: list[str] = []
    warns: list[str] = []

    match = FOLDER_RE.match(folder.name)
    if not match:
        fails.append(
            "E01: el nombre debe ser '<ID> · <Título>' (el encabezado del backlog), "
            f"no {folder.name!r}"
        )
        story = expected or ""
    else:
        story = expected or match.group(1)
        if expected and match.group(1) != expected:
            fails.append(
                f"E01: la carpeta es de {match.group(1)} y se esperaba {expected}"
            )

    missing = [name for name in FILES.values() if not (folder / name).is_file()]
    for name in missing:
        fails.append(f"E02: falta {name}")
    if missing:
        return fails, warns

    oc = frontmatter(folder / FILES["on-course"])
    if oc.get("reconstruida", "false").lower() != "true":
        declared = oc.get("id", "")
        # Una historia puede estar documentada por sub-fichas: US-ACC-10 se cubre
        # con US-ACC-10-A, -B, -C1 y -C2.
        if story and not (declared == story or declared.startswith(story + "-")):
            fails.append(
                f"E03: 01-on-course declara id {declared!r} y la historia es {story}"
            )

    e2e = frontmatter(folder / FILES["e2e"])
    if not e2e.get("orden", "").startswith("1 de 2"):
        fails.append("E04: 02-protocolo-e2e debe declarar orden '1 de 2' (corre primero)")
    if "exit" not in e2e:
        fails.append("E04: 02-protocolo-e2e debe declarar los códigos de salida")

    manual = frontmatter(folder / FILES["manual"])
    if manual.get("driver", "").lower() != "agente":
        fails.append("E05: 03-protocolo-manual debe declarar driver: agente")
    if manual.get("executor", "").lower() != "humano":
        fails.append("E05: 03-protocolo-manual debe declarar executor: humano")
    if not manual.get("orden", "").startswith("2 de 2"):
        fails.append("E05: 03-protocolo-manual debe declarar orden '2 de 2' (después)")
    if "## Registro de la sesión" not in body(folder / FILES["manual"]):
        fails.append("E05: 03-protocolo-manual necesita la sección 'Registro de la sesión'")

    verdict = frontmatter(folder / FILES["verdict"])
    values = {key: verdict.get(key, "pending") for key in ("automatizado", "manual", "veredicto")}
    for key, value in values.items():
        if value not in VERDICT_VALUES:
            fails.append(f"E06: {key} = {value!r} no es uno de {sorted(VERDICT_VALUES)}")
    if values["veredicto"] == "PASS" and (
        values["automatizado"] != "PASS" or values["manual"] != "PASS"
    ):
        fails.append(
            "E07: veredicto PASS exige automatizado PASS y manual PASS "
            f"(automatizado={values['automatizado']}, manual={values['manual']})"
        )
    if values["veredicto"] == "PASS" and (
        "pending" in values.values() or "BLOCKED" in values.values()
    ):
        fails.append("E07: un PASS no puede convivir con pending ni BLOCKED")

    if values["automatizado"] in {"PASS", "FAIL"}:
        if not (folder / "run.mjs").is_file():
            fails.append("E08: el canal automático tiene resultado y no hay run.mjs")
        if not (folder / "evidence/01/result.json").is_file():
            fails.append("E08: el canal automático tiene resultado y no hay evidence/01/result.json")

    if values["manual"] in {"PASS", "FAIL"}:
        manual_evidence = list((folder / "evidence").glob("*/manual-*.md"))
        if not manual_evidence:
            fails.append(
                "E09: el canal manual tiene resultado y no hay evidence/*/manual-*.md"
            )
        else:
            text = "\n".join(p.read_text(encoding="utf-8", errors="ignore") for p in manual_evidence)
            if "Firma" not in text:
                fails.append("E09: la evidencia manual no tiene sección de Firma")

    if values["veredicto"] == "pending":
        warns.append("E10: el veredicto sigue pendiente (no es un fallo, es trabajo abierto)")

    return fails, warns


def main() -> int:
    parser = argparse.ArgumentParser(description="Gate de un paquete de evaluación (N11).")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--path", help="carpeta de evaluación de una historia")
    group.add_argument("--root", help="carpeta que contiene varias historias")
    parser.add_argument("--story", help="ID esperado (por ejemplo US-ACC-01)")
    parser.add_argument("--all", action="store_true", help="valida todas las carpetas de --root")
    args = parser.parse_args()

    if args.path:
        folder = Path(args.path)
        if not folder.is_dir():
            print(f"BLOCKED: no existe {folder}")
            return 2
        fails, warns = check_one(folder, args.story)
        for warn in warns:
            print(f"WARN: {warn}")
        for fail in fails:
            print(f"FAIL: {fail}")
        print(f"RESULT: {'FAIL' if fails else 'PASS'} — {folder.name}")
        return 1 if fails else 0

    root = Path(args.root)
    if not root.is_dir():
        print(f"BLOCKED: no existe {root}")
        return 2
    folders = sorted(d for d in root.iterdir() if d.is_dir())
    if not folders:
        print(f"BLOCKED: {root} no tiene carpetas de historia")
        return 2
    if not args.all:
        print("BLOCKED: con --root hace falta --all (o usá --path)")
        return 2

    total_fails = 0
    for folder in folders:
        fails, _warns = check_one(folder)
        if fails:
            total_fails += len(fails)
            print(f"FAIL: {folder.name}")
            for fail in fails:
                print(f"  {fail}")
        else:
            print(f"PASS: {folder.name}")
    print(f"\n{len(folders)} paquete(s) · {total_fails} fallo(s)")
    return 1 if total_fails else 0


if __name__ == "__main__":
    sys.exit(main())
