#!/usr/bin/env python3
"""Deterministic gate for the skills of akuri-quality-skills.

Validates the Agent Skills contract used by OpenCode, dsh and akuri-studio:

  * the frontmatter is **valid YAML** (a line-based reader is not enough: dsh's
    provider rejects a plain scalar that contains ": ", e.g. a description with
    "Triggers: a, b" inside it);
  * `name` is present, kebab-case and equals the directory;
  * `description` is present and bounded;
  * `triggers:` is a non-empty list;
  * capability.json lists exactly the shipped skills.

Usage: python3 tools/check-skills.py [--json]
Prints PASS/FAIL and exits non-zero on FAIL.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

try:
    import yaml
except ImportError:  # pragma: no cover - environment guard
    print("FAIL: [check-skills] PyYAML is required to validate the frontmatter (pip install pyyaml)")
    raise SystemExit(1)

ROOT = Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
CAPABILITY = ROOT / "capability.json"
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
MAX_DESCRIPTION = 1024


def read_frontmatter(text: str) -> tuple[dict | None, str | None]:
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
    skills: list[dict[str, object]] = []

    if not CAPABILITY.is_file():
        errors.append("capability.json missing")
    if not SKILLS.is_dir():
        errors.append("skills/ missing")

    declared: list[str] = []
    if CAPABILITY.is_file():
        try:
            declared = list(json.loads(CAPABILITY.read_text()).get("skills", []))
        except json.JSONDecodeError as exc:
            errors.append(f"capability.json is not valid JSON: {exc}")

    shipped = sorted(p.name for p in SKILLS.iterdir() if p.is_dir()) if SKILLS.is_dir() else []
    if declared and sorted(declared) != shipped:
        errors.append(f"capability.json skills {declared} != shipped {shipped}")

    for skill_id in shipped:
        file = SKILLS / skill_id / "SKILL.md"
        if not file.is_file():
            errors.append(f"{skill_id}: SKILL.md missing")
            continue
        text = file.read_text(encoding="utf-8")
        data, error = read_frontmatter(text)
        if error:
            errors.append(f"{skill_id}: {error}")
            continue
        name = str(data.get("name") or "")
        description = str(data.get("description") or "")
        triggers = data.get("triggers")
        if not NAME_RE.match(name):
            errors.append(f"{skill_id}: invalid name '{name}'")
        if name != skill_id:
            errors.append(f"{skill_id}: name '{name}' must match the directory")
        if not description:
            errors.append(f"{skill_id}: description missing")
        elif len(description) > MAX_DESCRIPTION:
            errors.append(f"{skill_id}: description exceeds {MAX_DESCRIPTION} characters")
        if len(name) > 64:
            errors.append(f"{skill_id}: name exceeds 64 characters")
        if not isinstance(triggers, list) or not [t for t in triggers if str(t).strip()]:
            errors.append(f"{skill_id}: triggers missing (needs a non-empty `triggers:` list)")
        skills.append(
            {
                "id": skill_id,
                "name": name,
                "description_length": len(description),
                "triggers": len(triggers) if isinstance(triggers, list) else 0,
            }
        )

    if errors:
        for error in errors:
            print(f"FAIL: [check-skills] {error}")
        return 1

    if "--json" in sys.argv:
        print(json.dumps({"verdict": "PASS", "skills": skills}, indent=2))
    else:
        print(f"PASS: [check-skills] {len(skills)} skill(s) valid")
        for skill in skills:
            print(
                f"  {skill['id']}  ({skill['description_length']} chars, "
                f"{skill['triggers']} triggers)"
            )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
