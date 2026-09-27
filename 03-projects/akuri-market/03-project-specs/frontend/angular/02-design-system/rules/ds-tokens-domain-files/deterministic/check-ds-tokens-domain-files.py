#!/usr/bin/env python3
"""Deterministic checker for the ds-tokens-domain-files rule (invariant).

A conforming Akuri-OMA rule: has a `> File:` header, a MUST statement, references
its canonical keyword, declares its gate, and has NO placeholder. Proximity: the
probabilistic/ and deterministic/ companions are co-located.

Additionally, verifies the rule declares the TWO-TIER layout (primitives/ + composites/),
the domain files of each tier, the layer rule (a primitive never references a composite),
and the design-mode domain separation.

Exit 0 PASS / 1 FAIL. (L1 rule 9: probabilistic proposes; this guarantees.)
"""
import re, sys, os

GATE = r"gate|audit|structure-checker"
KW = r"ds-tokens-domain-files|domain|tokens"
PRIMITIVES = ["colors.css", "gradients.css", "typography.css", "effects.css", "shadows.css", "spacing.css"]
COMPOSITES = ["surfaces.css", "status.css", "forms.css", "components", "data-viz.css", "design-mode.css"]
LAYER_RULE = r"primitive.*never.*composite|layer rule|never.*composite"
NO_MIX = r"no domain mixing|never mixed|self-contained"
DM = r"design-mode|design mode|FAB"

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check-ds-tokens-domain-files.py <rule.md>"); return 1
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
        errs.append("rule must reference its canonical keyword: ds-tokens-domain-files")
    if not re.search(GATE, text, re.IGNORECASE):
        errs.append("rule must declare its gate")
    if not re.search(r"primitives/|PRIMITIVES", text):
        errs.append("rule must declare tier 1: tokens/primitives/")
    if not re.search(r"composites/|COMPOSITES", text):
        errs.append("rule must declare tier 2: tokens/composites/")
    missing_prim = [f for f in PRIMITIVES if f not in text.lower()]
    if missing_prim:
        errs.append("rule must declare ALL primitive files, missing: %s" % ", ".join(missing_prim))
    missing_comp = [f for f in COMPOSITES if f not in text.lower()]
    if missing_comp:
        errs.append("rule must declare ALL composite files, missing: %s" % ", ".join(missing_comp))
    if not re.search(LAYER_RULE, text, re.IGNORECASE):
        errs.append("rule must declare the layer rule (a primitive NEVER references a composite)")
    if not re.search(NO_MIX, text, re.IGNORECASE):
        errs.append("rule must declare no-domain-mixing (each domain file self-contained)")
    if not re.search(DM, text, re.IGNORECASE):
        errs.append("rule must declare the design-mode domain (FAB / design mode)")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(path)
    for comp in ("propose-ds-tokens-domain-files.md",):
        if not os.path.isfile(os.path.join(d, "probabilistic", comp)):
            errs.append("proximity: missing probabilistic/%s" % comp)
    for comp in ("check-ds-tokens-domain-files.py",):
        if not os.path.isfile(os.path.join(d, "deterministic", comp)):
            errs.append("proximity: missing deterministic/%s" % comp)
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: ds-tokens-domain-files rule conformant")
    return 0

if __name__ == "__main__":
    sys.exit(main())