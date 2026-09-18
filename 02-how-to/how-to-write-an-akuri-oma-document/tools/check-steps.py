#!/usr/bin/env python3
"""DETERMINISTIC TOOL: check-steps

Validates that a document has the CHAPTER structure agreed for akuri-oma
documents: CHAPTER 1 (PURPOSE & USE MODES), CHAPTER 2 (CONTEXT), CHAPTER 3
(STEPS), CHAPTER 4 (EVALUATION & CLOSING), with numbered SECTIONS 01-, 02-, ...

Contract: ENTRY ARGUMENTS in, RESULT out.

Usage:
    python3 tools/check-steps.py --path <document.md>

Exit:
    0 -> PASS
    1 -> FAIL
"""

import argparse
import re
import sys

REQUIRED_CHAPTERS = [
    r"## CHAPTER 1:",
    r"#+ SECTION 01-PURPOSE",
    r"#+ SECTION 02-USE-MODES",
    r"#+ SECTION 03-WRITE-CHAPTER-CONTEXT|#+ SECTION 01-TECHNOLOGIES",
    r"## CHAPTER 3: STEPS",
    r"## CHAPTER 4: EVALUATION & CLOSING",
]


def main() -> int:
    parser = argparse.ArgumentParser(description="Check CHAPTER/SECTION structure of a document.")
    parser.add_argument("--path", required=True, help="Path to the document to check.")
    args = parser.parse_args()

    try:
        with open(args.path, "r", encoding="utf-8") as handle:
            content = handle.read()
    except FileNotFoundError:
        print(f"FAIL: document not found: {args.path}")
        return 1

    failures = []
    for pattern in REQUIRED_CHAPTERS:
        if not re.search(pattern, content, re.MULTILINE):
            failures.append(pattern)

    if failures:
        for pattern in failures:
            print(f"FAIL: missing structure element: {pattern}")
        return 1

    numbered = re.findall(r"### SECTION (\d{2})-", content)
    if not numbered:
        print("FAIL: no numbered SECTIONS found (expected two-digit numbering 01-, 02-, ...)")
        return 1

    print("PASS: CHAPTER/SECTION structure complete.")
    return 0


if __name__ == "__main__":
    sys.exit(main())