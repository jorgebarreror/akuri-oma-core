#!/usr/bin/env python3
"""Deterministic checker for the orchestrate-bootstrap-nestjs orchestrator.

FORM gate: the orchestrator must declare `> File:` header, purpose, Socratic negotiation (flags),
preconditions, an ordered invocation of the bootstrap-config how-tos, a gate per step, bundled
governing rules, the fixed architecture -> engineering -> functionality gate order, no placeholder,
and proximity (companions co-located). Exit 0 PASS / 1 FAIL (L1 rule 9).
"""
import re, sys, os

REQ = [
    (r">\s*File:\s*\S+", "missing File: header"),
    (r"purpose", "orchestrator must declare its purpose"),
    (r"Socratic|socratic", "orchestrator must declare Socratic negotiation"),
    (r"--instance", "orchestrator must name its Socratic flags (--instance)"),
    (r"preconditions|conditions of entry", "orchestrator must declare preconditions"),
    (r"ordered invocation|ordered|invokes?|how-tos", "orchestrator must have an ordered invocation of how-tos"),
    (r"gate|deterministic|check", "orchestrator must declare a gate per step"),
    (r"bundled rules|governing rules|rules", "orchestrator must bundle governing rules per step"),
    (r"architecture[\s\S]{0,60}engineering[\s\S]{0,60}functionality", "orchestrator must fix the global gate order"),
    (r"firebase|Firebase", "orchestrator must reference firebase init"),
    (r"cors|CORS", "orchestrator must reference CORS"),
    (r"version|VERSION", "orchestrator must reference version metadata"),
    (r"env|ConfigModule|dotenv", "orchestrator must reference .env/ConfigModule"),
    (r"swagger|Swagger|DocumentBuilder", "orchestrator must reference Swagger"),
]

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <orchestrator.md> [--check-doc]"); return 1
    path = sys.argv[1]
    try:
        text = open(path).read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1
    errs = []
    for pat, msg in REQ:
        if not re.search(pat, text, re.IGNORECASE):
            errs.append(msg)
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(path)
    if not os.path.isfile(os.path.join(d, "probabilistic", "propose.md")):
        errs.append("proximity: missing probabilistic/propose.md")
    if not os.path.isfile(os.path.join(d, "deterministic", "check.py")):
        errs.append("proximity: missing deterministic/check.py")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    if "--instance" in sys.argv:
        inst = sys.argv[sys.argv.index("--instance")+1]
        if not os.path.isfile(os.path.join(inst, "src", "main.ts")):
            print("FAIL (sufficiency): %s has no src/main.ts" % inst); return 1
        print("PASS: orchestrator 'orchestrate-bootstrap-nestjs' conforming + instance %s satisfiable" % inst)
        return 0
    print("PASS: orchestrator 'orchestrate-bootstrap-nestjs' conforming + co-located companions present")
    return 0

if __name__ == "__main__":
    sys.exit(main())