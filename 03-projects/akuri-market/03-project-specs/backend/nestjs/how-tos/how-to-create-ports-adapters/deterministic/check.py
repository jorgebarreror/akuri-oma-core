#!/usr/bin/env python3
"""Deterministic checker for the how-to-create-ports-adapters how-to construction.

A conforming how-to BUILD step: declares a `> File:` header, cites its
preconditions (conditions of entry), its steps, its gate, and leaves no
placeholder. Also verifies the probabilistic/ + deterministic/ companions are
co-located (proximity). This is the L1 rule 9 deterministic guarantee for this
how-to: the proposed artifact only passes if it satisfies the how-to's form.
Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

PRE_KW = r"port|use-case|Data Connect"
GATE_KW = r"(gate|deterministic|check|structure-checker|connection-checker|behavior-gate|test)"

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <how-to.md>"); return 1
    path = sys.argv[1]
    try:
        text = open(path).read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1
    errs = []
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header")
    if not re.search(r"preconditions|conditions of entry", text, re.IGNORECASE):
        errs.append("how-to must declare its preconditions (conditions of entry)")
    if not re.search(PRE_KW, text, re.IGNORECASE):
        errs.append("how-to must reference its preconditions: port|use-case|Data Connect")
    if not re.search(r"## steps|steps", text, re.IGNORECASE):
        errs.append("how-to must have steps")
    if not re.search(GATE_KW, text, re.IGNORECASE):
        errs.append("how-to must declare its gate")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(path)
    if not os.path.isfile(os.path.join(d, "probabilistic", "propose.md")):
        errs.append("proximity: missing probabilistic/propose.md")
    if not os.path.isfile(os.path.join(d, "deterministic", "build.py")):
        errs.append("proximity: missing deterministic/build.py")
    if not os.path.isfile(os.path.join(d, "deterministic", "check.py")):
        errs.append("proximity: missing deterministic/check.py")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: how-to-create-ports-adapters construction conforming + co-located companions present")
    return 0

if __name__ == "__main__":
    sys.exit(main())
