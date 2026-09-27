#!/usr/bin/env python3
"""DETERMINISTIC TOOL: check-syntax (vocabulary-driven)

Validates that every pseudocode line of a document follows the akuri-oma
GRAMMAR. The allowed vocabulary (VERBS, TYPES, MARKERS, FLOW tokens) is loaded
from a vocab file --vocab, so the same tool validates both the base language
and proposed extensions.

Rules:
- MARKERS (CHAPTER/SECTION) open structural blocks.
- A `WRITE <TYPE>:` or `WRITE --target=<path>` line opens a content block.
- Any non-empty line that is not a VERB/MARKER/FLOW token and appears under an
  open WRITE block is CONTINUATION content.
- Any other line must start with a VERB from the vocabulary.
- `END` closes a loop/if block.

Contract: ENTRY ARGUMENTS in, RESULT out.

Usage:
    python3 tools/check-syntax.py --vocab <vocab-file> --path <document.md>

Exit:
    0 -> PASS
    1 -> FAIL
"""

import argparse
import os
import re
import sys


def load_vocab(path):
    vocab = {"verbs": [], "types": [], "markers": [], "flow": []}
    with open(path, "r", encoding="utf-8") as handle:
        for line in handle:
            line = line.strip()
            if not line or ":" not in line:
                continue
            family, _, rest = line.partition(":")
            family = family.strip().lower()
            words = rest.split()
            if family in vocab:
                vocab[family] = words
    return vocab


def classify(stripped, vocab):
    marker = re.match(r"^#{2,3}\s+", stripped)
    if marker and marker.group(0).count("#") <= 4:
        inner = stripped.lstrip("#").strip()
        head = inner.split(":", 1)[0].split()[0] if inner.split() else ""
        if head.upper() in vocab["markers"]:
            return "marker", head.upper()
    tokens = stripped.split()
    if tokens and tokens[0] in vocab["verbs"]:
        return "verb", tokens[0]
    if tokens and tokens[0] in vocab["flow"]:
        return "flow", tokens[0]
    return "content", None


def main() -> int:
    parser = argparse.ArgumentParser(description="Check pseudocode syntax against a vocabulary.")
    parser.add_argument("--path", required=True, help="Path to the document to check.")
    parser.add_argument("--vocab", required=True, help="Path to the vocabulary file.")
    args = parser.parse_args()

    vocab = load_vocab(args.vocab)

    try:
        with open(args.path, "r", encoding="utf-8") as handle:
            lines = handle.readlines()
    except FileNotFoundError:
        print(f"FAIL: document not found: {args.path}")
        return 1

    failures = []
    in_pseudocode = False
    open_write = False
    in_fence = False
    skip_until_second_close = 0

    frontmatter_open = lines[0].strip() == "---"
    for number, raw in enumerate(lines, start=1):
        stripped = raw.strip()

        if not stripped:
            continue

        if frontmatter_open:
            if stripped == "---":
                frontmatter_open = False
            continue

        # Fenced code blocks are LITERAL content: exempt from the GRAMMAR.
        if stripped.startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue

        if stripped.startswith("#"):
            kind, value = classify(stripped, vocab)
            if kind == "marker":
                in_pseudocode = True
                open_write = False
                continue
            if not in_pseudocode:
                continue
            if kind == "content":  # heading like "# title" inside pseudocode region
                if not open_write:
                    failures.append(f"{number}: heading outside any WRITE block: {stripped}")
                    continue
            continue

        if not in_pseudocode:
            continue

        kind, value = classify(stripped, vocab)

        if kind == "verb":
            open_write = False
            if value == "WRITE":
                rest = stripped[len("WRITE "):]
                tokens = rest.split()
                if tokens and tokens[0].rstrip(":") in vocab["types"]:
                    open_write = True
                    continue
                if tokens and tokens[0].startswith("--target="):
                    open_write = True
                    continue
                failures.append(f"{number}: WRITE without a valid TYPE or --target: {stripped}")
                continue
            if value == "LOOP":
                if not re.search(r"^LOOP\s+over\s+\S+", stripped):
                    failures.append(f"{number}: LOOP must be 'LOOP over <list>': {stripped}")
                continue
            if value == "IF":
                if "THEN" not in stripped:
                    failures.append(f"{number}: IF must contain THEN: {stripped}")
                continue
            continue

        if kind == "flow":
            open_write = False
            continue

        if kind == "content":
            if open_write:
                continue
            failures.append(f"{number}: content outside any WRITE block: {stripped}")
            continue

    if failures:
        print("FAIL: invalid pseudocode lines:")
        for line in failures:
            print(f"  {line}")
        return 1

    print("PASS: all pseudocode lines follow the akuri-oma GRAMMAR.")
    return 0


if __name__ == "__main__":
    sys.exit(main())