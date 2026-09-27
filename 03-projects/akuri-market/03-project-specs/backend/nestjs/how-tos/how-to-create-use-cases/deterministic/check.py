#!/usr/bin/env python3
"""Deterministic checker for the how-to-create-use-cases how-to.

Form gate + optional runtime verification of BOTH use-case sets in a module dir.
Checks: header, purpose, preconditions, steps, gate, no placeholder, proximity
(propose.md + build-crud.py + build-workflow.py co-located).
With --module-dir + --entity it verifies the CRUD (core) and Workflow (lifecycle)
sets exist, each with the 5 standard actions.
Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

KW = r"(core|crud|lifecycle|workflow|execute\(|BaseLifecycleUseCase)"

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
        errs.append("how-to must reference CRUD/workflow keywords")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(path)
    for required in ["probabilistic/propose.md", "deterministic/build-crud.py",
                     "deterministic/build-workflow.py", "deterministic/check.py"]:
        if not os.path.isfile(os.path.join(d, required)):
            errs.append("proximity: missing %s" % required)
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    # runtime verification of the built sets
    if "--module-dir" in sys.argv and "--entity" in sys.argv:
        md = sys.argv[sys.argv.index("--module-dir")+1]
        ent = sys.argv[sys.argv.index("--entity")+1]
        ent_sv = re.sub(r"-", "_", ent).lower()
        base = os.path.join(md, "application", "use-cases")
        core_dir = os.path.join(base, "core", ent_sv)
        life_dir = os.path.join(base, "lifecycle", ent_sv)
        crud_actions = ["create", "find-all", "find-by-id", "update", "delete"]
        wf_actions = ["soft-delete", "archive", "restore", "suspend", "purge"]
        missing = []
        for a in crud_actions:
            if not os.path.isfile(os.path.join(core_dir, "%s.%s.use-case.ts" % (ent_sv, a))):
                missing.append("core/%s.%s" % (ent_sv, a))
        for a in wf_actions:
            if not os.path.isfile(os.path.join(life_dir, "%s.%s.use-case.ts" % (ent_sv, a))):
                missing.append("lifecycle/%s.%s" % (ent_sv, a))
        if missing:
            print("FAIL (verify): missing use-cases:")
            for m in missing: print("  missing:", m)
            return 1
        print("VERIFY-OK(both use-case sets present: 5 CRUD + 5 workflow)")
    print("PASS: how-to-create-use-cases conforming + dual builders present")
    return 0

if __name__ == "__main__":
    sys.exit(main())