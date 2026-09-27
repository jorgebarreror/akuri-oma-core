#!/usr/bin/env python3
"""Deterministic checker for the orchestrator 'orchestrate-create-design-system-element'.

Role 1 — artefact conformance: orchestrator doc declares header, purpose,
preconditions, ordered invocation, bundled rules per step, fixed global gate
order (architecture → engineering → functionality), Socratic negotiation,and no
placeholder.

Role 2 — Socratic sufficiency + structure probe when invoked:
`--gather <instance> <scope> <name> [<domain|kind>]` validates the gathered
conditions (instance akuri-front, scope in token|component|layout|fonts, name
kebab + 'ds-' prefix when applicable, token domain declared, layout kind valid);
`--probe` additionally verifies the instance is bootstrapped and the
design-system skeleton exists (tokens/index.css + components/layout/index.ts +
components/index.ts).

Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

VALID_SCOPES = {"token", "component", "layout", "fonts"}
INSTANCE_RE = r"^[a-z0-9]+(?:-[a-z0-9]+)*$"
TIER_DOMAINS = {"primitives": ["colors", "gradients", "typography", "effects", "shadows", "spacing"],
                "composites": ["surfaces", "status", "forms", "components", "data-viz", "design-mode"]}
LAYOUT_KINDS = {"layout", "container", "row", "section", "subsection"}

REQ = [
    (r">\s*File:\s*\S+", "missing File: header"),
    (r"purpose", "orchestrator must declare its purpose"),
    (r"preconditions|conditions of entry", "orchestrator must declare its preconditions"),
    (r"ordered invocation|ordered|invokes?|steps", "orchestrator must have an ordered invocation"),
    (r"gate|deterministic|check", "orchestrator must declare a gate per step"),
    (r"bundled rules|governing rules|rules", "orchestrator must bundle governing rules per step"),
    (r"architecture.*engineering.*functionality", "orchestrator must fix the global gate order architecture → engineering → functionality"),
    (r"socratic|abort|valid options", "orchestrator must declare Socratic negotiation + abort-on-invalid"),
]


def gather_test(instance, scope, name, extra):
    errs = []
    if not re.fullmatch(INSTANCE_RE, instance or ""):
        errs.append("ABORT: instance '%s' is not kebab-case" % instance)
    if scope not in VALID_SCOPES:
        errs.append("ABORT: scope '%s' invalid; valid: token|component|layout|fonts" % scope)
    if scope in ("token", "component", "layout"):
        if not re.fullmatch(INSTANCE_RE, name or ""):
            errs.append("ABORT: element name '%s' is not kebab-case" % name)
        elif not name.startswith("ds-"):
            errs.append("ABORT: element name '%s' must use the universal 'ds-' prefix" % name)
    if scope == "token" and extra and extra not in TIER_DOMAINS.get("primitives", []) and extra not in TIER_DOMAINS.get("composites", []) and extra != "components":
        valid = ["primitives:" + d for d in TIER_DOMAINS["primitives"]] + ["composites:" + d for d in TIER_DOMAINS["composites"]]
        errs.append("ABORT: token domain '%s' invalid; valid (tier:domain): %s" % (extra, ", ".join(valid)))
    if scope == "layout" and extra and extra not in LAYOUT_KINDS:
        errs.append("ABORT: layout kind '%s' invalid; valid: %s" % (extra, ", ".join(sorted(LAYOUT_KINDS))))
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    return 0


def probe(root, instance, design_root):
    if not root:
        print("FAIL: ABORT — --root is required for the probe; the orchestrator never assumes the monorepo location"); return 1
    if not instance:
        print("FAIL: ABORT — instance is required for the probe; the orchestrator never assumes the instance"); return 1
    target = os.path.join(root, instance)
    errs = []
    if not os.path.isfile(os.path.join(target, "angular.json")):
        errs.append("ABORT: instance '%s' not bootstrapped (no angular.json)" % instance)
    ds = os.path.join(target, design_root, "design")
    if not os.path.isfile(os.path.join(ds, "tokens", "index.css")):
        errs.append("ABORT: design-system skeleton missing (tokens/index.css absent; run how-to-ds-create)")
    if not os.path.isfile(os.path.join(ds, "components", "layout", "index.ts")):
        errs.append("ABORT: design-system skeleton missing (components/layout/index.ts absent)")
    if not os.path.isfile(os.path.join(ds, "components", "index.ts")):
        errs.append("ABORT: design-system skeleton missing (components/index.ts absent)")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: design-system skeleton present")
    return 0


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <orchestrator.md> [--check-doc|--gather i s n [extra]|--probe i]"); return 1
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
    if errs:
        for e in errs: print("FAIL:", e)
        return 1

    if "--check-doc" in sys.argv[2:]:
        print("PASS: orchestrate-create-design-system-element doc conformant")
        return 0

    if "--gather" in sys.argv[2:]:
        rest = sys.argv[sys.argv.index("--gather") + 1:][:4]
        while len(rest) < 4:
            rest.append("")
        return gather_test(*rest)

    if "--probe" in sys.argv[2:]:
        rest = sys.argv[sys.argv.index("--probe") + 1:]
        root = sys.argv[sys.argv.index("--root") + 1] if "--root" in sys.argv[2:] and sys.argv.index("--root") + 1 < len(sys.argv) else None
        dr = sys.argv[sys.argv.index("--design-root") + 1] if "--design-root" in sys.argv[2:] and sys.argv.index("--design-root") + 1 < len(sys.argv) else None
        if "--root" in rest:
            rest = rest[:rest.index("--root")]
        if "--design-root" in rest:
            rest = rest[:rest.index("--design-root")]
        instance = next((a for a in rest if not a.startswith("--") and a), None)
        return probe(root, instance, dr)

    print("PASS: doc conformant (use --check-doc / --gather / --probe)")
    return 0


if __name__ == "__main__":
    sys.exit(main())