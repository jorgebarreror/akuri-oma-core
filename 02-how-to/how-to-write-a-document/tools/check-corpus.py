#!/usr/bin/env python3
"""DETERMINISTIC TOOL: check-corpus

Walks every `.md` of the akuri-oma-system corpus and requires the three gates on
each document: FRONTMATTER (check-frontmatter), CHAPTER/SECTION structure
(check-steps) and the GRAMMAR (check-syntax). One PASS/FAIL per document, plus a
summary. Contract: ENTRY ARGUMENTS in, RESULT out.

Usage:
    python3 tools/check-corpus.py [--root <dir>]

Exit:
    0 -> PASS (every document conforms)
    1 -> FAIL (at least one document failed at least one gate)
    2 -> invalid entry condition (root or vocabulary not found)
"""

import argparse
import subprocess
import sys
from pathlib import Path

TOOLS = Path(__file__).resolve().parent
# tools -> how-to folder -> 02-how-to -> akuri-oma-system
REPO_ROOT = TOOLS.parents[2]

CHECK_DOCUMENT = TOOLS / "check-document.py"
CHECK_STEPS = TOOLS / "check-steps.py"
CHECK_SYNTAX = REPO_ROOT / "05-pseudocode" / "tools" / "check-syntax.py"
VOCAB = REPO_ROOT / "05-pseudocode" / "vocab.base.yaml"


def run(script: Path, *args: str) -> int:
    proc = subprocess.run(
        [sys.executable, str(script), *args],
        capture_output=True,
        text=True,
    )
    return proc.returncode


def main() -> int:
    parser = argparse.ArgumentParser(description="Check the whole corpus against the three gates.")
    parser.add_argument("--root", default=str(REPO_ROOT), help="Corpus root (default: akuri-oma-system).")
    parser.add_argument("--exclude", action="append", default=[],
                        help="Path substring to skip, relative to root (repeatable). E.g. an artifact tree that is copied, not corpus.")
    args = parser.parse_args()

    root = Path(args.root).resolve()
    if not root.is_dir():
        print(f"FAIL: root not found: {root}")
        return 2
    if not CHECK_SYNTAX.exists() or not VOCAB.exists():
        print("FAIL: check-syntax or vocab.base.yaml not found beside the root")
        return 2

    docs = sorted(p for p in root.rglob("*.md") if ".git" not in p.parts and "node_modules" not in p.parts)
    if args.exclude:
        docs = [p for p in docs if not any(x in str(p.relative_to(root)) for x in args.exclude)]
    failures = 0
    for doc in docs:
        c_fm = run(CHECK_DOCUMENT, "--path", str(doc))
        c_st = run(CHECK_STEPS, "--path", str(doc))
        c_sy = run(CHECK_SYNTAX, "--vocab", str(VOCAB), "--path", str(doc))
        ok = c_fm == 0 and c_st == 0 and c_sy == 0
        if not ok:
            failures += 1
            print(f"FAIL {doc.relative_to(root)}  [document={c_fm} steps={c_st} syntax={c_sy}]")
        else:
            print(f"PASS {doc.relative_to(root)}")

    if failures:
        print(f"FAIL: {failures}/{len(docs)} documents do not conform")
        return 1
    print(f"PASS: all {len(docs)} documents conform (doc-type contract + steps + syntax)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
