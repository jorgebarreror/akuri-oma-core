#!/usr/bin/env python3
"""Deterministic checker for a filled tech-stack form.

Usage: check.py <artifact.md>  -> prints PASS/FAIL, exit 0/1.

A form is conforming when every declared field is present and non-empty, and
the artifact carries a `> File:` header. This is the L1 rule 9 guarantee:
probabilistic proposes, this script guarantees.
"""
import re, sys

REQUIRED_FIELDS = ["technology", "major-version", "layer", "scope-role", "capabilities", "depends-on", "canonical-files", "compliance"]

PLACEHOLDERS = ["_fill here_", "<feature>", "<rule>", "<tech>", "<env>", "TODO:"]

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <artifact.md>"); return 1
    path = sys.argv[1]
    try:
        with open(path) as f:
            text = f.read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1

    errs = []
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header self-declaration")

    lines_lower = [ln.lower() for ln in text.splitlines()]
    for fld in REQUIRED_FIELDS:
        hit = any(fld in ln for ln in lines_lower)
        if not hit:
            errs.append("missing field: %s" % fld)
            continue
        # field must not be followed by an empty placeholder on the next line
        for i, ln in enumerate(lines_lower):
            if fld in ln and i+1 < len(lines_lower) and "fill here" in lines_lower[i+1] and "fill here" not in ln:
                errs.append("field left empty: %s" % fld); break

    for pat in PLACEHOLDERS:
        if pat in text:
            errs.append("leftover placeholder: %s" % pat)

    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: artifact is a conforming %s form" % "Tech-Stack")
    return 0

if __name__ == "__main__":
    sys.exit(main())
