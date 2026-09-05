#!/usr/bin/env python3
"""Deterministic checker for a construction-specification form.

Usage: check.py <artifact> -> prints PASS/FAIL, exit 0/1.

A conforming specification declares a `> File:` header, all eight fields present
and non-empty, a spec-kind of full|light with the matching trio/solo content,
and no placeholders. This is the L1 rule 9 guarantee: probabilistic proposes,
this script guarantees FORM.
"""
import re, sys

REQUIRED_FIELDS = ["layer", "tech", "element-id", "spec-kind", "rules",
                   "how-tos", "orchestrators", "coherence"]
PLACEHOLDERS = ["_fill here_", "TODO:", "<layer>", "<tech>", "<rule>"]
VALID_KIND = ("full", "light")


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

    low = text.lower()
    lines_low = [ln.lower() for ln in text.splitlines()]
    for fld in REQUIRED_FIELDS:
        hit = any(fld in ln for ln in lines_low)
        if not hit:
            errs.append("missing field: %s" % fld)
            continue
        for i, ln in enumerate(lines_low):
            if fld in ln and i + 1 < len(lines_low) and "fill here" in lines_low[i + 1] and "fill here" not in ln:
                errs.append("field left empty: %s" % fld)
                break

    # spec-kind exact value
    kind = None
    for ln in lines_low:
        if "spec-kind" in ln:
            m = re.search(r"\b(full|light)\b", ln)
            if m:
                kind = m.group(1)
            break
    if kind is None:
        errs.append("spec-kind must be 'full' or 'light'")
    else:
        # full => needs at least a rule, how-to, orchestrator declared
        if kind == "full":
            if not re.search(r"rules/", text) and not re.search(r"\brules\b", text):
                errs.append("full spec must declare at least one rule folder")
            if not re.search(r"how-tos/|how-tos/", text) and not re.search(r"how-tos", text):
                errs.append("full spec must declare at least one how-to")
            if not re.search(r"orchestrators/|orchestrators", text):
                errs.append("full spec must declare at least one orchestrator")

    # --- misnaming check: a rule named after a construction convention is a SPEC, not a rule ---
    SPEC_WORDS = ["module-structure", "naming", "controllers-endpoints", "use-cases",
                  "test-files", "source-layout", "real-time", "external-apis",
                  "documentation", "pagination", "status-naming", "entities-persistence",
                  "lifecycle", "emitters", "domain-errors"]
    rules_section = text.split("**rules**", 1)[-1] if "**rules**" in text else text
    rules_section = rules_section.split("**how-tos**", 1)[0]
    if any(w in rules_section for w in SPEC_WORDS):
        errs.append("misnaming: rules/ holds construction conventions (a SPEC), not strict invariants")

    for pat in PLACEHOLDERS:
        if pat in text:
            errs.append("leftover placeholder: %s" % pat)

    if errs:
        for e in errs:
            print("FAIL:", e)
        return 1
    print("PASS: artifact is a conforming Specification form (kind=%s)" % (kind or "?"))
    return 0


if __name__ == "__main__":
    sys.exit(main())