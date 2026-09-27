#!/usr/bin/env python3
"""Deterministic checker for the how-to-create-entity how-to.

Form gate: the how-to must carry a `> File:` header, purpose, preconditions,
steps, a gate, and no placeholder, with probabilistic/ + deterministic/
companions co-located. Additionally, if a module-dir is given, verifies the
constructed entity file exists and is domain-pure/dual-status shaped.
Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

KW = r"(create\(\)|clone\(|recordStatus|workflowStatus|domain-pure|dual-status)"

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
        errs.append("how-to must reference domain pattern keywords")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(path)
    if not os.path.isfile(os.path.join(d, "probabilistic", "propose.md")):
        errs.append("proximity: missing probabilistic/propose.md")
    if not os.path.isfile(os.path.join(d, "deterministic", "check.py")):
        errs.append("proximity: missing deterministic/check.py")
    if not os.path.isfile(os.path.join(d, "deterministic", "build.py")):
        errs.append("proximity: missing deterministic/build.py (this how-to is a constructor)")
    # optional runtime verification of the built entity
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    if "--module-dir" in sys.argv and "--entity" in sys.argv:
        md = sys.argv[sys.argv.index("--module-dir")+1]
        ent = sys.argv[sys.argv.index("--entity")+1]
        ent_snake = re.sub(r"-", "_", ent).lower()
        ef = os.path.join(md, "domain", "entities", ent_snake + ".entity.ts")
        if not os.path.isfile(ef):
            print("FAIL (verify): entity file not found: %s" % ef)
            return 1
        c = open(ef).read()
        ent_class = "".join(part.capitalize() for part in re.split(r"[-_]", ent.lower()) if part)
        if "import { RecordStatus }" not in c or "class %s" % ent_class not in c:
            print("FAIL (verify): entity not domain-pure/dual-status shaped")
            return 1
        print("VERIFY-OK(entity file present + domain-pure/dual-status)")
    print("PASS: how-to-create-entity conforming + constructor present")
    return 0

if __name__ == "__main__":
    sys.exit(main())