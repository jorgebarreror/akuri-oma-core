#!/usr/bin/env python3
"""Deterministic checker for an authored per-technology orchestrator form.

Usage: check.py <orchestrator.md>  -> prints PASS/FAIL, exit 0/1.

A form is conforming when it declares the required fields present and non-empty, carries a
`> File:` header, and leaves no `_fill here_` placeholders. This is the L1 rule 9 guarantee:
probabilistic proposes, this script guarantees. An orchestrator MUST carry preconditions +
ordered-invocation + governing-rules-per-step (it assembles; it is NOT an atomic how-to).
"""
import re, sys

REQUIRED_FIELDS = [
    "topic-name", "kind", "target-technology", "composite-artifact",
    "preconditions", "ordered-invocation", "governing-rules-per-step",
    "deterministic-checker", "probabilistic-proposer", "barrel-entry",
    "socratic-negotiation",
]
PLACEHOLDERS = ["_fill here_", "TODO:"]


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <orchestrator.md>")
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

    if "orchestrator" not in text.lower():
        errs.append("kind: this form authors an ORCHESTRATOR, but 'orchestrator' is not declared")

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

    for pat in PLACEHOLDERS:
        if pat in text:
            errs.append("leftover placeholder: %s" % pat)

    if errs:
        for e in errs:
            print("FAIL:", e)
        return 1
    print("PASS: artifact is a conforming Orchestrator form")
    return 0


if __name__ == "__main__":
    sys.exit(main())
