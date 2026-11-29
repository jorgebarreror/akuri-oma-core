#!/usr/bin/env python3
"""DETERMINISTIC TOOL: check-ruleset

Guarantees the RULESET contract: a RULESET is a NAMED selection of rules — the body
of gates that must be satisfied for an artifact of a given kind to be valid in a
context. It is NOT a procedure: it only declares which gates apply.

Contract: ENTRY ARGUMENTS in, RESULT out.

Usage:
    python3 tools/check-ruleset.py --path <ruleset.md> [--action=create|audit|fix]

Actions:
    audit  (default) -> verify the ruleset declaration; FAIL lists every missing piece
    create           -> write the canonical skeleton if the ruleset is absent
    fix              -> create the skeleton if absent; never rewrites authored content

Exit:
    0 -> PASS
    1 -> FAIL
    2 -> invalid --action value or invalid entry condition
"""

import argparse
import re
import sys
from pathlib import Path

REQUIRED = ["file", "doc-type", "level", "area", "position", "title", "summary", "technology", "applies-to", "rules"]

SKELETON = """---
file: {name}
doc-type: RULESET
level: L3
area: A2
position: 0
title: RULESET_{title}
summary: <1..2 lines: which artifact, in which technology, and which gates it selects>
technology: <angular|react|nestjs|...>
applies-to: <page|module|service|...>
rules: [<RULE_ID>, ...]
---

# RULESET — {Title}

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: <the artifact this ruleset validates and why>

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=<tech>; APPLIES-TO=<artifact>

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-SELECTION

WRITE INFO: this ruleset selects by reference the gates: <RULE_ID, ...>

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate and all
belong to the same technology.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when the selection is sound; FAIL otherwise.
"""


def split_frontmatter(text: str):
    if not text.startswith("---\n"):
        return None, text
    end = text.find("\n---", 4)
    if end == -1:
        return None, text
    body_start = text.find("\n", end + 1) + 1
    return text[4:end], text[body_start:]


def fields(frontmatter: str) -> dict:
    out = {}
    for line in frontmatter.splitlines():
        m = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if m:
            out[m.group(1)] = m.group(2).strip()
    return out


def parse_list(raw: str):
    raw = raw.strip()
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    return [x.strip() for x in re.split(r"[,\s]+", raw) if x.strip()]


def validate(path: Path) -> list[str]:
    failures = []
    if not path.exists():
        return [f"ruleset not found: {path}"]

    frontmatter, _ = split_frontmatter(path.read_text(encoding="utf-8"))
    if frontmatter is None:
        return ["missing FRONTMATTER (must start with ---)"]

    f = fields(frontmatter)
    for key in REQUIRED:
        if key not in f or f[key] == "" or f[key].startswith("<"):
            failures.append(f"missing or placeholder field: {key}")

    if f.get("doc-type") and f["doc-type"] != "RULESET":
        failures.append(f"doc-type must be RULESET, found: {f['doc-type']}")
    if f.get("level") and not re.match(r"^L[1-5]$", f["level"]):
        failures.append(f"level must be L1..L5, found: {f['level']}")
    if f.get("area") and not re.match(r"^A[1-3]$", f["area"]):
        failures.append(f"area must be A1..A3, found: {f['area']}")

    rules = parse_list(f.get("rules", ""))
    if not rules:
        failures.append("rules must be a non-empty selection of RULE_IDs")
    return failures


def write_skeleton(path: Path) -> None:
    stem = path.stem
    path.write_text(
        SKELETON.format(name=path.name, title=stem.upper().replace("-", "_"), Title=stem.replace("-", " ").title()),
        encoding="utf-8",
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Guarantee the ruleset contract (a named selection of rules).")
    parser.add_argument("--path", required=True, help="Path to the ruleset document.")
    parser.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = parser.parse_args()

    path = Path(args.path).resolve()

    if args.action == "create":
        if path.exists():
            print(f"PASS: ruleset already present: {args.path}")
            return 0
        write_skeleton(path)
        print(f"PASS: created ruleset skeleton: {args.path}")
        return 0

    if args.action == "fix":
        if not path.exists():
            write_skeleton(path)
            print(f"PASS: created ruleset skeleton: {args.path}")
        failures = validate(path)
        if failures:
            for item in failures:
                print(f"FAIL: {item}")
            return 1
        print(f"PASS: ruleset contract satisfied: {args.path}")
        return 0

    failures = validate(path)
    if failures:
        for item in failures:
            print(f"FAIL: {item}")
        return 1
    print(f"PASS: ruleset contract satisfied (named selection of rules): {args.path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
