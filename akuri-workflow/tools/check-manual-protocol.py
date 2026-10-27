#!/usr/bin/env python3
"""Deterministic gate for the manual test protocol of one Akuri-OMA story.

Reads `<repo>/.akuri/on-course.md`, resolves the manual protocol artifact
(`layers.manual.artifact`, or `--protocol`), and validates that the protocol
exists, declares its metadata, covers every manual acceptance criterion, and has
the required structure. With `--signed`, it also requires the navigator's
signature.

Exit: 0 PASS; 1 FAIL; 2 invalid entry condition (ficha or PyYAML missing).

Usage:
  python3 check-manual-protocol.py --repo <repo> [--protocol <path>] [--signed]
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

try:
    import yaml
except ImportError:  # pragma: no cover - entry condition
    yaml = None

AC_RE = re.compile(r"AC-\d+")
STEP_AC_RE = re.compile(r"\(AC-\d+\)")
PLACEHOLDER_RE = re.compile(r"^(<.*>|pending|todo|tbd|)$", re.I)


def split_frontmatter(text: str):
    match = re.match(r"^---\r?\n(.*?)\r?\n---\s*\n?(.*)$", text, re.S)
    if not match:
        return {}, text
    return yaml.safe_load(match.group(1)) or {}, match.group(2)


def as_dict(value) -> dict:
    return value if isinstance(value, dict) else {}


def as_list(value) -> list:
    return value if isinstance(value, list) else []


def is_na(layer) -> bool:
    if isinstance(layer, str):
        return layer.strip() == "na"
    if isinstance(layer, dict):
        return layer.get("na") is True or layer.get("status") == "na"
    return False


def manual_acs(story: dict) -> list[str]:
    found: list[str] = []
    for entry in as_list(story.get("manual_verification")):
        if isinstance(entry, dict):
            ac = str(entry.get("ac", "")).strip()
            if ac:
                found.append(ac)
        elif isinstance(entry, str):
            found.extend(AC_RE.findall(entry))
    if not found:
        layer = as_dict(as_dict(story.get("layers")).get("manual"))
        for ac in as_list(layer.get("justified_by")):
            if AC_RE.fullmatch(str(ac).strip()):
                found.append(str(ac).strip())
    return sorted(dict.fromkeys(found))


def protocol_path(repo: Path, story: dict, override: str | None) -> Path:
    if override:
        return (repo / override).resolve()
    layer = as_dict(as_dict(story.get("layers")).get("manual"))
    declared = layer.get("artifact")
    if isinstance(declared, str) and declared.strip():
        return (repo / declared.strip()).resolve()
    for entry in as_list(story.get("manual_verification")):
        if isinstance(entry, dict) and isinstance(entry.get("protocol"), str):
            return (repo / entry["protocol"]).resolve()
    return (repo / ".akuri" / "work" / "manual" / f"{story.get('id', 'story')}.md").resolve()


def sections(body: str) -> dict[str, str]:
    out: dict[str, str] = {}
    current = None
    buffer: list[str] = []
    for line in body.splitlines():
        if line.startswith("## "):
            if current is not None:
                out[current] = "\n".join(buffer).strip()
            current = line[3:].strip().lower()
            buffer = []
        elif current is not None:
            buffer.append(line)
    if current is not None:
        out[current] = "\n".join(buffer).strip()
    return out


def steps(step_block: str) -> list[dict[str, str]]:
    found: list[dict[str, str]] = []
    current: dict[str, str] | None = None
    for line in step_block.splitlines():
        header = re.match(r"^###\s+(.*)$", line)
        if header:
            if current is not None:
                found.append(current)
            current = {"title": header.group(1).strip()}
            continue
        if current is None:
            continue
        field = re.match(r"^-\s*([A-Za-z ]+):\s*(.*)$", line)
        if field:
            current[field.group(1).strip().lower()] = field.group(2).strip()
    if current is not None:
        found.append(current)
    return found


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", required=True)
    parser.add_argument("--protocol")
    parser.add_argument("--signed", action="store_true")
    args = parser.parse_args()

    if yaml is None:
        print("FAIL: PyYAML is required (pip install pyyaml)")
        return 2

    repo = Path(args.repo).resolve()
    ficha = repo / ".akuri" / "on-course.md"
    if not ficha.is_file():
        print(f"FAIL M01: no on-course.md at {ficha}")
        return 2

    story, _ = split_frontmatter(ficha.read_text(encoding="utf-8"))
    if not isinstance(story, dict):
        print("FAIL M01: on-course.md frontmatter is not a mapping")
        return 1

    acs = manual_acs(story)
    if not acs:
        print("PASS: no manual AC declared (nothing to validate)")
        return 0

    path = protocol_path(repo, story, args.protocol)
    if not path.is_file():
        print(f"FAIL M02: protocol not found: {path}")
        return 1

    meta, body = split_frontmatter(path.read_text(encoding="utf-8"))
    meta = as_dict(meta)
    errors: list[str] = []

    if str(meta.get("story", "")).strip() != str(story.get("id", "")).strip():
        errors.append(f"M03: protocol story {meta.get('story')!r} != ficha id {story.get('id')!r}")
    protocol_acs = [str(x).strip() for x in as_list(meta.get("ac"))]
    missing_meta = [ac for ac in acs if ac not in protocol_acs]
    if missing_meta:
        errors.append(f"M03: protocol ac missing {missing_meta}")
    for key in ("build", "environment", "seed"):
        if not str(meta.get(key, "")).strip():
            errors.append(f"M03: protocol {key} is empty")

    body_sections = sections(body)
    for required in ("preconditions", "steps", "abort and rollback", "cleanup", "signature"):
        if required not in body_sections:
            errors.append(f"M05: missing section '{required}'")

    step_list = steps(body_sections.get("steps", ""))
    if not step_list:
        errors.append("M09: no steps declared")
    step_acs: set[str] = set()
    for index, step in enumerate(step_list, start=1):
        title = step.get("title", "")
        refs = STEP_AC_RE.findall(title)
        if not refs:
            errors.append(f"M06: step {index} has no (AC-n) reference")
        for ref in refs:
            step_acs.add(ref[1:-1])
        for field in ("action", "expected", "evidence to capture"):
            if not step.get(field, "").strip():
                errors.append(f"M06: step {index} missing '{field}'")

    uncovered = [ac for ac in acs if ac not in step_acs]
    if uncovered:
        errors.append(f"M04: manual AC not exercised by a step: {uncovered}")

    signature = body_sections.get("signature", "")
    signature_fields = {}
    for line in signature.splitlines():
        field = re.match(r"^-\s*([A-Za-z ]+):\s*(.*)$", line)
        if field:
            signature_fields[field.group(1).strip().lower()] = field.group(2).strip()
    for key in ("who", "when", "environment", "result"):
        if key not in signature_fields:
            errors.append(f"M07: signature missing '{key}'")
        elif args.signed and PLACEHOLDER_RE.match(signature_fields[key]):
            errors.append(f"M07: signature '{key}' is not signed")

    if errors:
        for error in errors:
            print(f"FAIL {error}")
        print(f"FAIL: {len(errors)} check(s) failed")
        return 1

    state = "signed" if args.signed else "structure"
    print(f"PASS: manual protocol {path.relative_to(repo)} — {len(step_list)} step(s), ACs {', '.join(acs)} ({state})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
