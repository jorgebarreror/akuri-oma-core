#!/usr/bin/env python3
"""Deterministic checker for the bilingual-swagger rule (invariant).

Validates: > File: header, MUST, canonical keyword (bilingual/en:/es:), gate,
no placeholder, proximity. Exit 0 PASS / 1 FAIL.
Optionally with --controller <abs> it greps the file for en:/es: presence.
"""
import re, sys, os

GATE = r"structure-checker|grep"
KW = r"bilingual|en:|es:"

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check-bilingual-swagger.py <rule.md> [--controller <abs>]")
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
        errs.append("rule must reference its canonical keyword: bilingual/en:/es:")
    if not re.search(GATE, text, re.IGNORECASE):
        errs.append("rule must declare its gate")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(path)
    if not os.path.isfile(os.path.join(d, "probabilistic", "propose-bilingual-swagger.md")):
        errs.append("proximity: missing probabilistic/propose-bilingual-swagger.md")
    if not os.path.isfile(os.path.join(d, "deterministic", "check-bilingual-swagger.py")):
        errs.append("proximity: missing deterministic/check-bilingual-swagger.py")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    if "--controller" in sys.argv:
        ctl = sys.argv[sys.argv.index("--controller")+1]
        if os.path.isfile(ctl):
            c = open(ctl).read()
            if "@Put(" in c:
                print("FAIL (verify): controller has @Put (no-put); and it must be bilingual")
                return 1
            if re.search(r"en: ", c) is None or re.search(r"es: ", c) is None:
                print("FAIL (verify): controller swagger is not bilingual")
                return 1
            print("VERIFY-OK(controller swagger bilingual)")
        else:
            print("FAIL (verify): controller not found: %s" % ctl)
            return 1
    print("PASS: rule 'bilingual-swagger' conforming + companions present")
    return 0

if __name__ == "__main__":
    sys.exit(main())