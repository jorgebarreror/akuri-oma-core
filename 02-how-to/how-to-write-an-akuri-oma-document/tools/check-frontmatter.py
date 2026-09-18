#!/usr/bin/env python3
"""DETERMINISTIC TOOL: check-frontmatter

Validates that a document starts with a FRONTMATTER (YAML block) and that the
required fields are present. Contract: ENTRY ARGUMENTS in, RESULT out.

Usage:
    python3 tools/check-frontmatter.py --path <document.md>

Exit:
    0 -> PASS
    1 -> FAIL
"""

import argparse
import re
import sys

REQUIRED_FIELDS = ["file", "doc-type", "level", "area", "position", "title", "summary"]


def main() -> int:
    parser = argparse.ArgumentParser(description="Check FRONTMATTER presence and required fields.")
    parser.add_argument("--path", required=True, help="Path to the document to check.")
    args = parser.parse_args()

    try:
        with open(args.path, "r", encoding="utf-8") as handle:
            content = handle.read()
    except FileNotFoundError:
        print(f"FAIL: document not found: {args.path}")
        return 1

    if not content.startswith("---\n"):
        print(f"FAIL: {args.path} does not start with a FRONTMATTER (---)")
        return 1

    end = content.find("\n---", 4)
    if end == -1:
        print(f"FAIL: {args.path} FRONTMATTER is not closed (---)")
        return 1

    frontmatter = content[4:end]
    missing = [field for field in REQUIRED_FIELDS if not re.search(rf"^{field}:", frontmatter, re.MULTILINE)]

    if missing:
        print(f"FAIL: missing required fields: {', '.join(missing)}")
        return 1

    print("PASS: FRONTMATTER present and complete.")
    return 0


if __name__ == "__main__":
    sys.exit(main())