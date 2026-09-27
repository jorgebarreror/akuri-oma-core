#!/usr/bin/env python3
"""DETERMINISTIC GATE: stress-tests set

Closes the stress-test instruction set: checks that every document carries a
complete FRONTMATTER, that the protocol document keeps the agreed CHAPTER/SECTION
structure, and that the declared instruction set is complete.

Contract: ENTRY ARGUMENTS in, RESULT out.

Usage:
    python3 deterministic/check.py [--path .]

Exit:
    0 -> PASS
    1 -> FAIL
"""

import argparse
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SET_ROOT = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(SET_ROOT, "tools", "lib"))
import common as C

REQUIRED_DOCS = [
    "README.md",
    "01-stress-test-protocol.md",
    "02-endpoint-inventory.md",
    "03-authentication.md",
    "04-websocket-realtime.md",
    "05-environment-throttler.md",
    "06-thresholds-and-verdict.md",
]

PROTOCOL_STRUCTURE = [
    r"## CHAPTER 1:",
    r"#+ SECTION 01-PURPOSE",
    r"#+ SECTION 02-USE-MODES",
    r"#+ SECTION 01-TECHNOLOGIES|#+ SECTION 03-WRITE-CHAPTER-CONTEXT",
    r"## CHAPTER 3: STEPS",
    r"## CHAPTER 4: EVALUATION & CLOSING",
]


def check_frontmatter(root, failures):
    for name in os.listdir(root):
        if not name.endswith(".md"):
            continue
        fields, err = C.parse_frontmatter(os.path.join(root, name))
        if err:
            failures.append(err)
            continue
        missing = C.missing_frontmatter_fields(fields)
        if missing:
            failures.append(f"{name}: missing frontmatter fields: {', '.join(missing)}")


def check_docs(root, failures):
    for name in REQUIRED_DOCS:
        if not os.path.isfile(os.path.join(root, name)):
            failures.append(f"missing required document: {name}")


def check_protocol_structure(root, failures):
    path = os.path.join(root, "01-stress-test-protocol.md")
    if not os.path.isfile(path):
        return
    with open(path, "r", encoding="utf-8") as handle:
        content = handle.read()
    for pattern in PROTOCOL_STRUCTURE:
        if not re.search(pattern, content, re.MULTILINE):
            failures.append(f"01-stress-test-protocol.md missing structure: {pattern}")
    if not re.findall(r"### SECTION (\d{2})-", content):
        failures.append("01-stress-test-protocol.md has no numbered SECTIONS (01-, 02-, ...)")


def main() -> int:
    parser = argparse.ArgumentParser(description="Gate the stress-tests instruction set.")
    parser.add_argument("--path", default=SET_ROOT, help="Path to the instruction set.")
    args = parser.parse_args()
    root = os.path.abspath(args.path)

    failures = []
    check_docs(root, failures)
    check_frontmatter(root, failures)
    check_protocol_structure(root, failures)

    if failures:
        return C.report(False, failures)
    return C.report(True, ["stress-tests instruction set conforms"])


if __name__ == "__main__":
    sys.exit(main())