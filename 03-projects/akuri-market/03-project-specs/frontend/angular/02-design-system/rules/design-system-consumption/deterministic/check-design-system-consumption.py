#!/usr/bin/env python3
"""Deterministic checker for the design-system-consumption rule (invariant.

A conforming Akuri-OMA rule: has a `> File:` header, a MUST statement, references
its canonical keyword, declares its gate,and has NO placeholder. Proximity:the
probabilistic/ and deterministic/ companions are co-located.

Exit 0 PASS / 1 FAIL. (L1 rule 9: probabilistic proposes; this guarantees.)
"""
import re, sys, os

GATE = r"gate|audit|connection-checker"
KW = r"design-system|showcase|tokens|components"

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check-design-system-consumption.py <rule.md>"); return 1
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
        errs.append("rule must reference its canonical keyword: design-system-consumption")
    if not re.search(GATE, text, re.IGNORECASE):
        errs.append("rule must declare its gate")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(path)
    if os.path.isfile(os.path.join(d, "probabilistic", "propose-design-system-consumption.md")) is False:
        errs.append("proximity: missing probabilistic/propose-design-system-consumption.md")
    if os.path.isfile(os.path.join(d, "deterministic", "check-design-system-consumption.py")) is False:
        errs.append("proximity: missing deterministic/check-design-system-consumption.py")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: rule 'design-system-consumption' conforming + co-located companions present")
    return 0

if __name__ == "__main__":
    sys.exit(main())