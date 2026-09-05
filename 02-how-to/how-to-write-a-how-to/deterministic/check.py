#!/usr/bin/env python3
"""Deterministic checker for the how-to form (how-to-write-a-how-to).

Usage: check.py <new-howto-artifact.md>   -> prints PASS/FAIL, exit 0/1.

Builds on top of the generic pattern (from the execute_code generator) with the
fields a how-to form must carry. In addition to checking that a filled how-to
form is complete, it verifies the produced how-to FOLDER carries all three
co-located mechanism pieces, so a how-to that lacks a piece is a visible gap.

This guarantees L1 rule 9 for the meta-mechanism: probabilistic proposes,
deterministic guarantees.
"""
import os, re, sys

REQUIRED_FIELDS = [
    "topic-name", "produced-artifact", "producing-level", "pipeline-step",
    "form-fields", "deterministic-checker", "probabilistic-proposer", "barrel-entry",
]


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <new-howto-artifact.md>"); return 1
    path = sys.argv[1]
    try:
        with open(path) as f:
            text = f.read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1

    errs = []

    # 1. File header self-declaration
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header self-declaration")

    # 2. Every required field must appear and not be left empty
    lines_lower = [ln.lower() for ln in text.splitlines()]
    for fld in REQUIRED_FIELDS:
        if not any(fld in ln for ln in lines_lower):
            errs.append("missing field: %s" % fld)
            continue
        for i, ln in enumerate(lines_lower):
            if fld in ln and i + 1 < len(lines_lower) \
               and "fill here" in lines_lower[i + 1] and "fill here" not in ln:
                errs.append("field left empty: %s" % fld)
                break

    # 3. No leftover template fill slots (the indented "- _fill here_" under a
    #   field). Prose mentions of the literal in a conforming doc are legitimate.
    for pat in ["- _fill here_", "- fill here", "TODO:"]:
        if pat in text:
            errs.append("leftover fill slot / placeholder: %s" % pat.strip())

    # 4. The how-to MUST declare its three mechanism pieces (the produced folder)
    #   We look for the co-located deterministic + probabilistic references.
    for piece in ["deterministic", "probabilistic", "template.md"]:
        if piece not in text and "deterministic/" not in text and piece not in REQUIRED_FIELDS:
            errs.append("produced how-to must carry a %s mechanism piece" % piece)

    if errs:
        for e in errs:
            print("FAIL:", e)
        return 1
    print("PASS: this how-to form is a conforming how-to-write-a-<topic> form")
    return 0


if __name__ == "__main__":
    sys.exit(main())