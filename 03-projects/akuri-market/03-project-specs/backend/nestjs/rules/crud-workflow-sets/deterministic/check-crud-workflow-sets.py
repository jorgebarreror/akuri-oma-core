#!/usr/bin/env python3
"""Deterministic checker for the crud-workflow-sets rule (invariant)."""
import re, sys, os
GATE = r"structure-checker|connection-checker"
KW = r"core|lifecycle|create|soft-delete|BaseLifecycleUseCase|application/use-cases"

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check-crud-workflow-sets.py <rule.md>"); return 1
    path = sys.argv[1]
    try:
        text = open(path).read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1
    errs = []
    if not re.search(r">\s*File:\s*\S+", text): errs.append("missing File: header")
    if not re.search(r"\bMUST\b", text): errs.append("rule must be a MUST statement")
    if not re.search(KW, text, re.IGNORECASE): errs.append("rule must reference core/lifecycle keywords")
    if not re.search(GATE, text, re.IGNORECASE): errs.append("rule must declare its gate")
    if re.search(r"_fill here_|TODO:", text): errs.append("leftover placeholder")
    d = os.path.dirname(path)
    if not os.path.isfile(os.path.join(d, "probabilistic", "propose-crud-workflow-sets.md")): errs.append("proximity: propose missing")
    if not os.path.isfile(os.path.join(d, "deterministic", "check-crud-workflow-sets.py")): errs.append("proximity: check missing")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: rule 'crud-workflow-sets' conforming + companions present")
    return 0

if __name__ == "__main__":
    sys.exit(main())