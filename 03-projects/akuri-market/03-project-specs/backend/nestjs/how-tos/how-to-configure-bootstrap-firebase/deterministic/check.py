#!/usr/bin/env python3
"""Deterministic checker for the how-to-configure-bootstrap-firebase how-to (bootstrap config piece).

Form gate: header, purpose, preconditions, steps, gate, no placeholder, proximity
(probabilistic/propose.md + deterministic/build.py + deterministic/check.py co-located).
Exit 0 PASS / 1 FAIL. (L1 rule 9: probabilistic proposes; this guarantees.)
"""
import re, sys, os

KW = r"firebase|admin.initializeApp|FIREBASE_"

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
    if not re.search(r"purpose", text, re.IGNORECASE):
        errs.append("how-to must declare purpose")
    if not re.search(r"preconditions|conditions of entry", text, re.IGNORECASE):
        errs.append("how-to must declare preconditions")
    if not re.search(r"steps", text, re.IGNORECASE):
        errs.append("how-to must have steps")
    if not re.search(r"gate|deterministic|structure-checker|behavior", text, re.IGNORECASE):
        errs.append("how-to must declare its gate")
    if not re.search(KW, text, re.IGNORECASE):
        errs.append("how-to must reference its canonical keyword")
    if not re.search("bootstrap", text, re.IGNORECASE):
        errs.append("how-to must reference the bootstrap/main.ts context")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(path)
    for required in ["probabilistic/propose.md", "deterministic/build.py", "deterministic/check.py"]:
        if not os.path.isfile(os.path.join(d, required)):
            errs.append("proximity: missing %s" % required)
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: how-to 'how-to-configure-bootstrap-firebase' conforming + co-located companions present")
    return 0

if __name__ == "__main__":
    sys.exit(main())
