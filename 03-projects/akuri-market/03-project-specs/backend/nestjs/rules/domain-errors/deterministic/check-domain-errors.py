#!/usr/bin/env python3
"""Deterministic checker for the domain-errors rule (invariant).

Validates: > File: header, MUST, canonical keyword (utility/domain/errors, extend),
gate, no placeholder, proximity. Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

GATE = r"structure-checker|connection-checker|grep"
KW = r"utility/domain/errors|extend|code|NotFoundError"

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check-domain-errors.py <rule.md>")
        return 1
    path = sys.argv[1]
    try:
        text = open(path).read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1
    errs = []
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header")
    if not re.search(r"\bMUST\b", text):
        errs.append("rule must be a MUST statement")
    if not re.search(KW, text, re.IGNORECASE):
        errs.append("rule must reference its canonical keyword: utility/domain/errors/extend")
    if not re.search(GATE, text, re.IGNORECASE):
        errs.append("rule must declare its gate")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(path)
    if not os.path.isfile(os.path.join(d, "probabilistic", "propose-domain-errors.md")):
        errs.append("proximity: missing probabilistic/propose-domain-errors.md")
    if not os.path.isfile(os.path.join(d, "deterministic", "check-domain-errors.py")):
        errs.append("proximity: missing deterministic/check-domain-errors.py")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: rule 'domain-errors' conforming + companions present")
    return 0

if __name__ == "__main__":
    sys.exit(main())