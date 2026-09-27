#!/usr/bin/env python3
"""Deterministic checker for the audit-fields (golden rule) invariant.

A conforming Akuri-OMA rule: has a `> File:` header, a MUST statement, references its
canonical keyword, declares its gate, and has NO placeholder. Proximity: probabilistic/
and deterministic/ companions are co-located. Exit 0 PASS / 1 FAIL (L1 rule 9).
The invariant read from the rule: every persisted record carries the full audit field set
(createdBy, updatedBy, deletedBy, deletedAt, createdAt, updatedAt) plus recordStatus and
workflowStatus.
"""
import re, sys, os

GATE = r"structure-checker"
KW = r"audit|createdBy|updatedBy|deletedBy|deletedAt|auditab"

# The FULL mandatory audit field set defined by the rule.
AUDIT_FIELDS = ["createdBy", "updatedBy", "deletedBy", "deletedAt", "createdAt", "updatedAt"]
STATUS_FIELDS = ["recordStatus", "workflowStatus"]


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check-audit-fields.py <rule.md>"); return 1
    path = sys.argv[1]
    try:
        text = open(path).read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1
    errs = []
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header")
    if not re.search(r"\bMUST\b", text):
        errs.append("rule must be a MUST statement (no exceptions)")
    if not re.search(KW, text, re.IGNORECASE):
        errs.append("rule must reference its canonical keyword: audit-fields")
    if not re.search(GATE, text, re.IGNORECASE):
        errs.append("rule must declare its gate (structure-checker)")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")

    # The rule BODY must enumerate the full audit field set + the 2 status fields.
    missing_fields = [f for f in AUDIT_FIELDS + STATUS_FIELDS if f not in text]
    if missing_fields:
        errs.append("rule must enumerate all fields: %s" % ", ".join(missing_fields))

    d = os.path.dirname(path)
    if os.path.isfile(os.path.join(d, "probabilistic", "propose-audit-fields.md")) is False:
        errs.append("proximity: missing probabilistic/propose-audit-fields.md")
    if os.path.isfile(os.path.join(d, "deterministic", "check-audit-fields.py")) is False:
        errs.append("proximity: missing deterministic/check-audit-fields.py")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: rule 'audit-fields' conforming + co-located companions present")
    return 0


if __name__ == "__main__":
    sys.exit(main())
