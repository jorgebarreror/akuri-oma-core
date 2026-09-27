#!/usr/bin/env python3
"""DETERMINISTIC TOOL: check-document

The GENERIC document gate. It reads the DOC-TYPE CONTRACT REGISTRY
(`doc-types.json`) and guarantees, for any document:

- the FRONTMATTER is present and complete for its `doc-type`;
- the type-specific fields declared by the registry are present;
- the type's own deterministic checker (if any) passes.

This is why a document VARIANT is a new entry in the registry, never a new how-to.

Contract: ENTRY ARGUMENTS in, RESULT out.

Usage:
    python3 tools/check-document.py --path <doc> [--action=create|audit|fix]

Exit:
    0 -> PASS
    1 -> FAIL
    2 -> invalid --action value or invalid entry condition
"""

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

TOOLS = Path(__file__).resolve().parent
REGISTRY = TOOLS.parent / "doc-types.json"

SKELETON = """---
file: {name}
doc-type: {dt}
level: {level}
area: {area}
position: 0
title: {title}
summary: <1..2 lines: what it is, when to use it, relevance>
{extra}---

# {title}

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: <what this document does>

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL (L1).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=<pattern>

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=<pattern>

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-<STEP-NAME>

WRITE INFO: <the steps of this document>

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: <the deterministic checks that close this document>

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
"""


def load_registry() -> dict:
    return json.loads(REGISTRY.read_text(encoding="utf-8"))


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


def run_checker(name: str, path: Path) -> int:
    script = TOOLS / f"{name}.py"
    if not script.exists():
        print(f"FAIL: declared checker not found: {name}")
        return 1
    proc = subprocess.run([sys.executable, str(script), "--path", str(path), "--action", "audit"], capture_output=True, text=True)
    sys.stdout.write(proc.stdout)
    if proc.stderr:
        sys.stderr.write(proc.stderr)
    return proc.returncode


def validate(path: Path, reg: dict) -> list[str]:
    failures = []
    if not path.exists():
        return [f"document not found: {path}"]
    frontmatter, _ = split_frontmatter(path.read_text(encoding="utf-8"))
    if frontmatter is None:
        return ["missing FRONTMATTER (must start with ---)"]
    f = fields(frontmatter)

    dt = f.get("doc-type", "")
    if not dt:
        return ["missing field: doc-type"]
    entry = reg["types"].get(dt)
    if entry is None:
        return [f"unknown doc-type: {dt} (not in the registry)"]

    for key in reg["base"] + entry.get("extra", []):
        if key not in f or f[key] == "" or f[key].startswith("<"):
            failures.append(f"missing or placeholder field: {key}")
    return failures


def write_skeleton(path: Path, reg: dict, doc_type: str) -> None:
    entry = reg["types"].get(doc_type, {"extra": []})
    extra = "".join(f"{k}: <value>\n" for k in entry.get("extra", []))
    stem = path.stem
    path.write_text(
        SKELETON.format(
            name=path.name,
            dt=doc_type,
            level="L1",
            area="A1",
            title=stem.upper().replace("-", "_"),
            extra=extra,
        ),
        encoding="utf-8",
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Generic document gate driven by the doc-type registry.")
    parser.add_argument("--path", required=True, help="Path to the document.")
    parser.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    parser.add_argument("--doc-type", default="README", help="Doc-type for create when the file is absent.")
    args = parser.parse_args()

    if not REGISTRY.exists():
        print(f"FAIL: registry not found: {REGISTRY}")
        return 2
    reg = load_registry()
    path = Path(args.path).resolve()

    if args.action == "create":
        if path.exists():
            print(f"PASS: document already present: {args.path}")
            return 0
        write_skeleton(path, reg, args.doc_type)
        print(f"PASS: created document skeleton ({args.doc_type}): {args.path}")
        return 0

    if args.action == "fix":
        if not path.exists():
            write_skeleton(path, reg, args.doc_type)
            print(f"PASS: created document skeleton ({args.doc_type}): {args.path}")
        failures = validate(path, reg)
        if failures:
            for item in failures:
                print(f"FAIL: {item}")
            return 1
        print(f"PASS: document contract satisfied: {args.path}")
        return 0

    failures = validate(path, reg)
    if failures:
        for item in failures:
            print(f"FAIL: {item}")
        return 1

    frontmatter, _ = split_frontmatter(path.read_text(encoding="utf-8"))
    dt = fields(frontmatter)["doc-type"]
    checker = reg["types"][dt].get("checker")
    if checker and run_checker(checker, path) != 0:
        return 1
    print(f"PASS: document contract satisfied ({dt}{' + ' + checker if checker else ''}): {args.path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
