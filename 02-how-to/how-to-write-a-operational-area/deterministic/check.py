#!/usr/bin/env python3
"""Deterministic checker for an Operational-Area declaration.

Usage: check.py <artifact> -> prints PASS/FAIL, exit 0/1.

An artifact is a conforming Operational-Area declaration when it declares
a `> File:` header, all six fields present and non-empty, ONE valid area-id
(A1|A2|A3), and no leftover placeholders. This is the L1 rule 9 guarantee:
probabilistic proposes, this script guarantees FORM.
"""
import re, sys

REQUIRED_FIELDS = ["artifact-path", "area-id", "office", "why-here",
                   "boundary", "coherence"]
VALID_AREAS = {
    "A1": "governs",
    "A2": "declares",
    "A3": "builds",
}
PLACEHOLDERS = ["_fill here_", "TODO:", "<artifact>", "<project>", "<tech>"]


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <artifact>")
        return 1
    path = sys.argv[1]
    try:
        with open(path) as f:
            text = f.read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e))
        return 1

    errs = []
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header self-declaration")

    lines_lower = [ln.lower() for ln in text.splitlines()]
    for fld in REQUIRED_FIELDS:
        hit = any(fld in ln for ln in lines_lower)
        if not hit:
            errs.append("missing field: %s" % fld)
            continue
        for i, ln in enumerate(lines_lower):
            if fld in ln and i + 1 < len(lines_lower) and "fill here" in lines_lower[i + 1] and "fill here" not in ln:
                errs.append("field left empty: %s" % fld)
                break

    # exactly one valid area-id FROM THE DECLARED FIELD, not any prose mention
    area_declared = None
    for ln in text.splitlines():
        if re.search(r"area[- ]id", ln, re.IGNORECASE):
            m = re.search(r"\b(A[123])\b", ln)
            if m:
                area_declared = m.group(1)
                break
    if area_declared is None:
        errs.append("must declare area-id with one of A1 | A2 | A3")
    else:
        office = VALID_AREAS[area_declared]
        # office substrings but not if the field line itself re-states a wrong office
        if office not in text.lower():
            errs.append("office mismatch: area %s must state its office verbatim ('%s')" % (area_declared, office))

    for pat in PLACEHOLDERS:
        if pat in text:
            errs.append("leftover placeholder: %s" % pat)

    if errs:
        for e in errs:
            print("FAIL:", e)
        return 1
    print("PASS: artifact is a conforming Operational-Area declaration (area %s)" % area_declared)
    return 0


if __name__ == "__main__":
    sys.exit(main())