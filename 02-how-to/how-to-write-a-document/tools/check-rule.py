#!/usr/bin/env python3
"""DETERMINISTIC TOOL: check-rule

Guarantees the RULE contract: a rule is the PAIR `declaration + gate`.

- A rule document declares its metadata (level, area, category, scope) AND its
  `gate`: the deterministic checker that verifies the rule.
- The declared gate file MUST exist beside the rule, and the `actions` it
  implements MUST cover create, audit and fix.

Contract: ENTRY ARGUMENTS in, RESULT out.

Usage:
    python3 tools/check-rule.py --path <rule.md> [--action=create|audit|fix]

Actions:
    audit  (default) -> verify the pair; FAIL lists every missing piece
    create           -> write the canonical skeleton if the rule is absent, and
                        a gate stub for the declared --gate (non-destructive)
    fix              -> create what is structurally missing (skeleton absent, or
                        gate file absent); never rewrites authored content

Exit:
    0 -> PASS
    1 -> FAIL
    2 -> invalid --action value or invalid entry condition
"""

import argparse
import os
import re
import sys
from pathlib import Path

REQUIRED = ["file", "doc-type", "level", "area", "position", "title", "summary", "category", "scope", "gate", "actions"]
REQUIRED_ACTIONS = ["create", "audit", "fix"]

SKELETON = """---
file: {name}
doc-type: RULE
level: L1
area: A1
position: 0
title: RULE_{title}
summary: <1..2 lines: what it governs and when it applies>
category: <transversal|architecture|engineering|behavior|process>
scope: <what it governs; and what it does NOT>
gate: tools/check-{stem}.py
actions: create, audit, fix
---

# Rule — {Title}

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: <what this rule governs, in one sentence>

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: CATEGORY=<category>; SCOPE=<scope>

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=<pattern>

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=<pattern>

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-RULE

WRITE RULE: <the invariant> — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when its gate verifies it in create, audit and fix.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when the gate passes; FAIL otherwise.
"""

GATE_STUB = '''#!/usr/bin/env python3
"""GATE for rule "{rule}" — scaffold. Implement the three flavors.

Contract: ENTRY ARGUMENTS in, RESULT out. --action create|audit|fix.
"""

import argparse
import sys


def main() -> int:
    parser = argparse.ArgumentParser(description="Gate for rule: {rule}")
    parser.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    parser.add_argument("--path", default=".")
    args = parser.parse_args()

    if args.action == "audit":
        print("FAIL: gate for rule '{rule}' is not implemented yet")
        return 1
    print("PASS: rule '{rule}' scaffold action=" + args.action)
    return 0


if __name__ == "__main__":
    sys.exit(main())
'''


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


def parse_actions(raw: str):
    raw = raw.strip()
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    return [a.strip() for a in re.split(r"[,\s]+", raw) if a.strip()]


def validate(path: Path) -> list[str]:
    failures = []
    if not path.exists():
        return [f"rule not found: {path}"]

    frontmatter, _ = split_frontmatter(path.read_text(encoding="utf-8"))
    if frontmatter is None:
        return ["missing FRONTMATTER (must start with ---)"]

    f = fields(frontmatter)
    for key in REQUIRED:
        if key not in f or f[key] == "" or f[key].startswith("<"):
            failures.append(f"missing or placeholder field: {key}")

    if f.get("doc-type") and f["doc-type"] != "RULE":
        failures.append(f"doc-type must be RULE, found: {f['doc-type']}")
    if f.get("level") and not re.match(r"^L[1-5]$", f["level"]):
        failures.append(f"level must be L1..L5, found: {f['level']}")
    if f.get("area") and not re.match(r"^A[1-3]$", f["area"]):
        failures.append(f"area must be A1..A3, found: {f['area']}")

    gate = f.get("gate", "")
    if gate and not gate.startswith("<"):
        gate_path = (path.parent / gate).resolve()
        if not gate_path.exists():
            failures.append(f"declared gate does not exist: {gate}")

    actions = parse_actions(f.get("actions", ""))
    if actions:
        missing = [a for a in REQUIRED_ACTIONS if a not in actions]
        if missing:
            failures.append("actions missing: " + ", ".join(missing))

    return failures


def write_skeleton(path: Path) -> None:
    stem = path.stem
    path.write_text(
        SKELETON.format(name=path.name, title=stem.upper().replace("-", "_"), Title=stem.replace("-", " ").title(), stem=stem),
        encoding="utf-8",
    )


def ensure_gate(path: Path) -> str | None:
    frontmatter, _ = split_frontmatter(path.read_text(encoding="utf-8"))
    if frontmatter is None:
        return None
    gate = fields(frontmatter).get("gate", "")
    if not gate or gate.startswith("<"):
        return None
    gate_path = (path.parent / gate).resolve()
    if gate_path.exists():
        return None
    gate_path.parent.mkdir(parents=True, exist_ok=True)
    gate_path.write_text(GATE_STUB.format(rule=path.stem), encoding="utf-8")
    return gate


def main() -> int:
    parser = argparse.ArgumentParser(description="Guarantee the rule contract (declaration + gate).")
    parser.add_argument("--path", required=True, help="Path to the rule document.")
    parser.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    args = parser.parse_args()

    path = Path(args.path).resolve()

    if args.action == "create":
        if path.exists():
            print(f"PASS: rule already present: {args.path}")
            return 0
        write_skeleton(path)
        created_gate = ensure_gate(path)
        print(f"PASS: created rule skeleton: {args.path}")
        if created_gate:
            print(f"PASS: created gate stub: {created_gate}")
        return 0

    if args.action == "fix":
        if not path.exists():
            write_skeleton(path)
            print(f"PASS: created rule skeleton: {args.path}")
        created_gate = ensure_gate(path)
        if created_gate:
            print(f"PASS: created gate stub: {created_gate}")
        failures = validate(path)
        if failures:
            for item in failures:
                print(f"FAIL: {item}")
            return 1
        print(f"PASS: rule contract satisfied: {args.path}")
        return 0

    failures = validate(path)
    if failures:
        for item in failures:
            print(f"FAIL: {item}")
        return 1
    print(f"PASS: rule contract satisfied (declaration + gate): {args.path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
