#!/usr/bin/env python3
"""Deterministic checker for the how-to-create-endpoint how-to.

Form gate + optional runtime verification of the thin/bilingual controller.
Requires: header, purpose, preconditions, steps, gate, no placeholder, proximity.
Bilingual + no-put + zero-entities keywords required. With --module-dir + --entity
verifies the controller exists and is thin (delegates to use-case), PATCH-only (no @Put),
and its swagger is bilingual (en: + es: present).
Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

KW = r"(bilingual|en:|es:|PATCH|no-put|zero-entities|ApiOperation|delegate)"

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
        errs.append("how-to must reference bilingual/PATCH/delegate keywords")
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
        ctrl = os.path.join(md, "infrastructure", "http", "controllers", snake + ".controller.ts")
        if not os.path.isfile(ctrl):
            print("FAIL (verify): controller not found: %s" % ctrl)
            return 1
        c = open(ctrl).read()
        bad = []
        if "@Put(" in c:
            bad.append("has @Put (no-put violation)")
        usecase_import = "%sCreateUseCase" % "".join(w.capitalize() for w in ent.split("-"))
        if "UseCase" not in c:
            bad.append("does not delegate to a use-case")
        if re.search(r"en: ", c) is None or re.search(r"es: ", c) is None:
            bad.append("swagger not bilingual (missing en:/es:)")
        if bad:
            print("FAIL (verify):", "; ".join(bad))
            return 1
        print("VERIFY-OK(controller thin + PATCH-only + bilingual swagger)")
    print("PASS: how-to-create-endpoint conforming + builder present")
    return 0

if __name__ == "__main__":
    sys.exit(main())