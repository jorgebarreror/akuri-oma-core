#!/usr/bin/env python3
"""Deterministic checker for the ds-tokens-universal rule (invariant).

A conforming Akuri-OMA rule: has a `> File:` header, a MUST statement, references
its canonical keyword, declares its gate, and has NO placeholder. Proximity: the
probabilistic/ and deterministic/ companions are co-located.

Exit 0 PASS / 1 FAIL. (L1 rule 9: probabilistic proposes; this guarantees.)
"""
import re, sys, os

GATE = r"gate|audit|structure-checker|portability"
KW = r"ds-tokens-universal|universal|parametriz|exportable|reusable"

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check-ds-tokens-universal.py <rule.md>"); return 1
    path = sys.argv[1]
    try:
        text = open(path).read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1
    errs = []
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header")
    if not re.search(r"\bMUST\b", text):
        errs.append("rule must be a MUST statement (no exceptions)")
    if not re.search(KW, text, re.IGNORECASE):
        errs.append("rule must reference its canonical keyword: ds-tokens-universal")
    if not re.search(GATE, text, re.IGNORECASE):
        errs.append("rule must declare its gate")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(path)
    for comp in ("propose-ds-tokens-universal.md",):
        if not os.path.isfile(os.path.join(d, "probabilistic", comp)):
            errs.append("proximity: missing probabilistic/%s" % comp)
    for comp in ("check-ds-tokens-universal.py",):
        if not os.path.isfile(os.path.join(d, "deterministic", comp)):
            errs.append("proximity: missing deterministic/%s" % comp)
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: ds-tokens-universal rule conformant")
    return 0

if __name__ == "__main__":
    sys.exit(main())