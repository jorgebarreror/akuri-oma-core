#!/usr/bin/env python3
"""Deterministic checker for the how-to-create-domain-errors how-to.

Form gate + optional runtime verification of the produced errors and bilingual
catalog. Requires: header, purpose, preconditions, steps, gate, no placeholder,
proximity (propose.md + build.py + check.py co-located), and keyword refs
(domain-error base hierarchy + bilingual). With --module-dir + --entity it
verifies the error classes + barrel + bilingual catalog exist.
Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

KW = r"(NotFoundError|ValidationError|ConflictError|ForbiddenError|utility/domain/errors|bilingual|en:|es:)"

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <how-to.md> [--module-dir <abs>] [--entity <Name>]")
        return 1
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
    if not re.search(r"gate|deterministic|structure-checker", text, re.IGNORECASE):
        errs.append("how-to must declare its gate")
    if not re.search(KW, text, re.IGNORECASE):
        errs.append("how-to must reference error-hierarchy + bilingual keywords")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(path)
    for required in ["probabilistic/propose.md", "deterministic/build.py", "deterministic/check.py"]:
        if not os.path.isfile(os.path.join(d, required)):
            errs.append("proximity: missing %s" % required)
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    if "--module-dir" in sys.argv and "--entity" in sys.argv:
        md = sys.argv[sys.argv.index("--module-dir")+1]
        ent = sys.argv[sys.argv.index("--entity")+1]
        snake = re.sub(r"-", "_", ent).lower()
        ef = os.path.join(md, "domain", "errors", snake + ".errors.ts")
        idx = os.path.join(md, "domain", "errors", "index.ts")
        cat = os.path.join(md, "docs", "error-catalog.md")
        missing = []
        for p, what in [(ef, "errors.ts"), (idx, "index.ts barrel")]:
            if not os.path.isfile(p):
                missing.append(what)
        if not os.path.isfile(cat):
            missing.append("docs/error-catalog.md")
        if missing:
            print("FAIL (verify):", ", ".join(missing))
            return 1
        # bilingual check on catalog
        c = open(cat).read()
        if "| en | es |" not in c:
            print("FAIL (verify): error-catalog not bilingual (missing en/es columns)")
            return 1
        print("VERIFY-OK(error classes + barrel + bilingual catalog present)")
    print("PASS: how-to-create-domain-errors conforming + builder present")
    return 0

if __name__ == "__main__":
    sys.exit(main())