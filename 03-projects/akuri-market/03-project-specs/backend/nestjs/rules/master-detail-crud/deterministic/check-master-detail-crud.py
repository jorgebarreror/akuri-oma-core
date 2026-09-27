#!/usr/bin/env python3
"""Deterministic checker for the master-detail-crud rule (invariant)."""
import re, sys, os
GATE = r"structure-checker|connection-checker"
KW = r"foreign-key|invoiceId|nested|items|master|NotFoundError|status-ownership|independent|inherited|recordStatus|workflowStatus"
MODE_MUST = r"recordStatus.*inherited.*no .*lifecycle|workflowStatus.*inherited.*no .*transition"

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check-master-detail-crud.py <rule.md>"); return 1
    path = sys.argv[1]
    try:
        text = open(path).read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1
    errs = []
    if not re.search(r">\s*File:\s*\S+", text): errs.append("missing File: header")
    if not re.search(r"\bMUST\b", text): errs.append("rule must be a MUST statement")
    if not re.search(KW, text, re.IGNORECASE): errs.append("rule must reference master-detail keywords")
    if not re.search(GATE, text, re.IGNORECASE): errs.append("rule must declare its gate")
    if "status-ownership" not in text or "independent" not in text or "inherited" not in text:
        errs.append("rule must declare status-ownership modes (independent/inherited)")
    if "default" in text.lower() and "independent" in text.lower() and not re.search(r"default[,;:]?[^.\n]*independent|when not declared.*independent", text, re.IGNORECASE):
        errs.append("rule must state independent as the default")
    if re.search(r"_fill here_|TODO:", text): errs.append("leftover placeholder")
    d = os.path.dirname(path)
    if not os.path.isfile(os.path.join(d, "probabilistic", "propose-master-detail-crud.md")): errs.append("proximity: propose missing")
    if not os.path.isfile(os.path.join(d, "deterministic", "check-master-detail-crud.py")): errs.append("proximity: check missing")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: rule 'master-detail-crud' conforming + companions present")
    return 0

if __name__ == "__main__":
    sys.exit(main())