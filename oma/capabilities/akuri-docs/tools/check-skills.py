#!/usr/bin/env python3
"""Validate the akuri-docs skill against the Agent Skills contract.

Checks YAML frontmatter, kebab-case name, bounded description, triggers list and
that capability.json lists exactly the shipped skills.

Usage: python3 tools/check-skills.py
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

try:
    import yaml
except ImportError:
    print("FAIL: PyYAML es necesario para validar el frontmatter")
    raise SystemExit(1)

ROOT = Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
CAPABILITY = ROOT / "capability.json"
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
MAX_DESCRIPTION = 1024


def frontmatter(text: str):
    match = re.match(r"^---\r?\n(.*?)\r?\n---", text, re.S)
    if not match:
        return None, "sin frontmatter"
    try:
        data = yaml.safe_load(match.group(1))
    except yaml.YAMLError as error:
        return None, f"YAML inválido: {error}"
    if not isinstance(data, dict):
        return None, "el frontmatter no es un mapping YAML"
    return data, None


def main() -> int:
    errors: list[str] = []
    declared: list[str] = []
    if CAPABILITY.is_file():
        declared = list(json.loads(CAPABILITY.read_text()).get("skills", []))
    else:
        errors.append("falta capability.json")
    shipped = sorted(p.name for p in SKILLS.iterdir() if p.is_dir() and (p / "SKILL.md").is_file())
    if sorted(declared) != shipped:
        errors.append(f"capability.json declara {declared} y existen {shipped}")
    for skill_id in shipped:
        file = SKILLS / skill_id / "SKILL.md"
        data, error = frontmatter(file.read_text(encoding="utf-8"))
        if error:
            errors.append(f"{skill_id}: {error}")
            continue
        if data.get("name") != skill_id or not NAME_RE.match(str(data.get("name", ""))):
            errors.append(f"{skill_id}: name debe ser kebab-case e igual al directorio")
        description = str(data.get("description", ""))
        if not description:
            errors.append(f"{skill_id}: description vacía")
        if len(description) > MAX_DESCRIPTION:
            errors.append(f"{skill_id}: description supera {MAX_DESCRIPTION} caracteres")
        triggers = data.get("triggers")
        if not isinstance(triggers, list) or not triggers:
            errors.append(f"{skill_id}: triggers debe ser una lista no vacía")
    if errors:
        for error in errors:
            print(f"FAIL: {error}")
        return 1
    print(f"PASS: {len(shipped)} skill(s) válido(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
