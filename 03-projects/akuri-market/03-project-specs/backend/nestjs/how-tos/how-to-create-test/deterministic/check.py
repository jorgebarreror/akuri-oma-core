#!/usr/bin/env python3
"""Deterministic checker for the how-to-create-test how-to.

Form gate + optional runtime verification of the generated test scaffolding.
Requires: header, purpose, preconditions, steps, gate, no placeholder, proximity
(propose.md + build.py + check.py co-located), behavior-gate keyword.
With --module-dir + --entity verifies both core+lifecycle spec dirs exist and
contain the 5 actions each.
Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

KW = r"(behavior-gate|mock|ports?|test|core|lifecycle|isMock)"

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
    if not re.search(r"gate|deterministic|behavior-gate|functionality", text, re.IGNORECASE):
        errs.append("how-to must declare its gate")
    if not re.search(KW, text, re.IGNORECASE):
        errs.append("how-to must reference behavior-gate/mock keywords")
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
        missing = []
        sets = {"core": ["create", "find-all", "find-by-id", "update", "delete"],
                "lifecycle": ["soft-delete", "archive", "restore", "suspend", "purge"]}
        for setname, actions in sets.items():
            sub = os.path.join(md, "application", "use-cases", setname, snake)
            for a in actions:
                uc = os.path.join(sub, "%s.%s.use-case.ts" % (snake, a))
                spec = os.path.join(sub, "%s.%s.use-case.spec.ts" % (snake, a))
                if not os.path.isfile(uc):
                    missing.append("use-case absent: %s.%s" % (setname, a))
                elif not os.path.isfile(spec):
                    missing.append("spec NOT co-located with use-case: %s/%s/%s.%s.spec" % (setname, snake, snake, a))
        if missing:
            print("FAIL (verify): missing test files:")
            for m in missing: print("  missing:", m)
            return 1
        print("VERIFY-OK(each use-case has its spec co-located, both CRUD + workflow sets)")
    print("PASS: how-to-create-test conforming + builder present")
    return 0

if __name__ == "__main__":
    sys.exit(main())