#!/usr/bin/env python3
"""Deterministic gate for the skills of akuri-workflow.

Validates the Agent Skills contract used by OpenCode and by akuri-studio:
frontmatter present, name matches the directory and the allowed pattern,
description present and bounded, a non-empty `triggers:` list, and
capability.json lists exactly the shipped skills. Prints PASS/FAIL and exits
non-zero on FAIL.

Usage: python3 tools/check-skills.py [--json]
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
CAPABILITY = ROOT / "capability.json"
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
MAX_DESCRIPTION = 1024


def frontmatter(text: str) -> dict[str, str]:
    match = re.match(r"^---\r?\n(.*?)\r?\n---", text, re.S)
    if not match:
        return {}
    out: dict[str, str] = {}
    for line in match.group(1).splitlines():
        kv = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if kv:
            out[kv.group(1)] = kv.group(2).strip().strip("\"'")
    return out


def block_list(text: str, key: str) -> list[str]:
    """Read a top-level YAML block sequence (`key:` followed by `- item` lines)."""
    match = re.search(rf"^{re.escape(key)}:\s*$", text, re.M)
    if not match:
        return []
    out: list[str] = []
    for line in text[match.end() :].splitlines():
        if not line.strip():
            continue
        if not line.startswith((" ", "\t")):
            break
        item = re.match(r"^\s*-\s+(.*)$", line)
        if item:
            out.append(item.group(1).strip().strip("\"'"))
    return out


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
        text = file.read_text()
        fm = frontmatter(text)
        name = fm.get("name", "")
        description = fm.get("description", "")
        triggers = block_list(text, "triggers")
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
        if not triggers:
            errors.append(f"{skill_id}: triggers missing (needs a non-empty `triggers:` list)")
        skills.append(
            {
                "id": skill_id,
                "name": name,
                "description_length": len(description),
                "triggers": len(triggers),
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
