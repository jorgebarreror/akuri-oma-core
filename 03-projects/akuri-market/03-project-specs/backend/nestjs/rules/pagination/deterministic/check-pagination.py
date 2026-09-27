#!/usr/bin/env python3
"""Deterministic checker for the pagination (golden rule) invariant.

Conforming Akuri-OMA rule: `> File:` header, a MUST statement, canonical keyword, gate declared,
no placeholder; probabilistic/ + deterministic/ companions co-located. Exit 0 PASS / 1 FAIL.
The invariant: every list endpoint returns the uniform envelope {items, total, page, limit,
totalPages} via ONE canonical shared file with normalizePagination defaults (page 1, limit 10,
maxLimit 100).
"""
import re, sys, os

GATE = r"structure-checker|test"
KW = r"pagination|paginated|items|totalPages|normalizePagination"
ENVELOPE = ["items", "total", "page", "limit", "totalPages"]


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check-pagination.py <rule.md>"); return 1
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
        errs.append("rule must reference its canonical keyword: pagination")
    if not re.search(GATE, text, re.IGNORECASE):
        errs.append("rule must declare its gate")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    missing = [f for f in ENVELOPE if f not in text]
    if missing:
        errs.append("rule must enumerate the envelope fields: %s" % ", ".join(missing))
    # defaults
    for d in ["page 1", "limit 10", "max 100", "maxLimit 100"]:
        if d not in text:
            errs.append("rule must state default: %s" % d)
    d = os.path.dirname(path)
    if os.path.isfile(os.path.join(d, "probabilistic", "propose-pagination.md")) is False:
        errs.append("proximity: missing probabilistic/propose-pagination.md")
    if os.path.isfile(os.path.join(d, "deterministic", "check-pagination.py")) is False:
        errs.append("proximity: missing deterministic/check-pagination.py")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: rule 'pagination' conforming + co-located companions present")
    return 0


if __name__ == "__main__":
    sys.exit(main())
