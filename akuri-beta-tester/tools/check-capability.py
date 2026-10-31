#!/usr/bin/env python3
"""check-capability.py — gate de la capability akuri-beta-tester.

Valida que la capability se declare coherente: manifiesto, skill, protocolo y
herramientas presentes, y que el contrato del skill (nombre, descripción,
triggers) se cumpla.

Uso: python3 tools/check-capability.py [--json]
Salida: 0 PASS, 1 FAIL.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

try:
    import yaml
except ImportError:  # pragma: no cover - environment guard
    print("FAIL: [check-capability] PyYAML is required to validate the frontmatter (pip install pyyaml)")
    raise SystemExit(1)

ROOT = Path(__file__).resolve().parent.parent
MAX_DESCRIPTION = 1024
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")

REQUIRED = [
    "capability.json",
    "plugin.mjs",
    "README.md",
    "PROVENANCE.md",
    "protocol/BETA-PROTOCOL.md",
    "tools/run-beta.mjs",
    "tools/check-beta.py",
    "tools/import-beta.py",
    "fixtures/app/index.html",
]


def frontmatter(text: str) -> tuple[dict | None, str | None]:
    """Return (mapping, error). Strict: the block must parse as YAML."""
    match = re.match(r"^---\r?\n(.*?)\r?\n---", text, re.S)
    if not match:
        return None, "missing frontmatter"
    try:
        data = yaml.safe_load(match.group(1))
    except yaml.YAMLError as exc:
        return None, f"invalid YAML frontmatter: {exc}"
    if not isinstance(data, dict):
        return None, "frontmatter is not a YAML mapping"
    return data, None


def main() -> int:
    errors: list[str] = []

    for rel in REQUIRED:
        if not (ROOT / rel).is_file():
            errors.append(f"falta {rel}")

    manifest: dict = {}
    manifest_path = ROOT / "capability.json"
    if manifest_path.is_file():
        try:
            manifest = json.loads(manifest_path.read_text())
        except json.JSONDecodeError as exc:
            errors.append(f"capability.json inválido: {exc}")
        if manifest.get("id") != ROOT.name:
            errors.append(f"capability.json id {manifest.get('id')!r} != carpeta {ROOT.name!r}")
        if manifest.get("schemaVersion") != 1:
            errors.append("capability.json schemaVersion != 1")

    skills_dir = ROOT / "skills"
    shipped = sorted(p.name for p in skills_dir.iterdir() if p.is_dir()) if skills_dir.is_dir() else []
    declared = sorted(manifest.get("skills", []))
    if declared != shipped:
        errors.append(f"skills declarados {declared} != enviados {shipped}")

    for skill_id in shipped:
        file = skills_dir / skill_id / "SKILL.md"
        if not file.is_file():
            errors.append(f"{skill_id}: falta SKILL.md")
            continue
        text = file.read_text()
        meta, error = frontmatter(text)
        if error:
            errors.append(f"{skill_id}: {error}")
            continue
        if meta.get("name") != skill_id:
            errors.append(f"{skill_id}: name {meta.get('name')!r} no coincide con la carpeta")
        if not NAME_RE.match(skill_id):
            errors.append(f"{skill_id}: nombre fuera del patrón kebab-case")
        description = str(meta.get("description") or "")
        if not description:
            errors.append(f"{skill_id}: falta description")
        elif len(description) > MAX_DESCRIPTION:
            errors.append(f"{skill_id}: description {len(description)} > {MAX_DESCRIPTION}")
        triggers = meta.get("triggers")
        if not isinstance(triggers, list) or not [t for t in triggers if str(t).strip()]:
            errors.append(f"{skill_id}: falta lista de triggers")

    plugin = (ROOT / "plugin.mjs").read_text() if (ROOT / "plugin.mjs").is_file() else ""
    for needle in (f"id: '{ROOT.name}'", "ctx.skills.register", "export async function define"):
        if needle not in plugin:
            errors.append(f"plugin.mjs no declara {needle!r}")

    protocol = (ROOT / "protocol/BETA-PROTOCOL.md").read_text() if (ROOT / "protocol/BETA-PROTOCOL.md").is_file() else ""
    for token in ("PASS", "FAIL", "BLOCKED", "ADR", "localhost"):
        if token not in protocol:
            errors.append(f"protocolo sin el token requerido {token!r}")

    for error in errors:
        print(f"FAIL {error}")
    if errors:
        print(f"FAIL: {len(errors)} problema(s)")
        return 1
    print(f"PASS: {ROOT.name} declarada, {len(shipped)} skill(s), protocolo y herramientas presentes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
