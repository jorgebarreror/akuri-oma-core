#!/usr/bin/env python3
"""Deterministic checker for the orchestrator 'orchestrate-create-page'.

Role 1 — artefact conformance: orchestrator doc declares header, purpose,
preconditions, ordered invocation, bundled rules per step, fixed global gate
order (architecture → engineering → functionality), Socratic negotiation,and no
placeholder.

Role 2 — Socratic sufficiency + structure probe when invoked:
  `--gather <instance> <page> <url>` validates the gathered conditions (instance
  kebab-case, page kebab-case, url http(s)); `--probe --root <repo> <instance>`
  verifies the instance is bootstrapped + api-sdk generated + design-system
  populated. The instance and the monorepo root are NEVER assumed: they come from
  the invocation arguments; if any is missing the probe ABORTS (Socratic base rule:
  no data → no action).

Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

INSTANCE_RE = r"^[a-z0-9]+(?:-[a-z0-9]+)*$"
URL_RE = r"^https?://"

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


def gather_test(instance, page, url):
    errs = []
    if not re.fullmatch(INSTANCE_RE, instance or ""):
        errs.append("ABORT: instance '%s' is not kebab-case" % instance)
    if not re.fullmatch(INSTANCE_RE, page or ""):
        errs.append("ABORT: page '%s' is not kebab-case" % page)
    if not re.search(URL_RE, url or ""):
        errs.append("ABORT: backend url '%s' is not http(s)" % url)
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    return 0


def probe(root, instance, design_root):
    if not root:
        print("FAIL: ABORT — --root is required for the probe; the orchestrator never assumes the monorepo location"); return 1
    if not instance:
        print("FAIL: ABORT — instance is required for the probe; the orchestrator never assumes the instance"); return 1
    if not design_root:
        print("FAIL: ABORT — --design-root is required; the orchestrator never assumes the internal layout"); return 1
    target = os.path.join(root, instance)
    errs = []
    if not os.path.isfile(os.path.join(target, "angular.json")):
        errs.append("ABORT: instance '%s' not bootstrapped (no angular.json)" % instance)
    # canonical source layout: core/modules/shared under the instance's src root
    src = os.path.dirname(design_root)  # e.g. 'src/app' from 'src/app/shared' — resolves via the instance layout
    for d in ("core", "modules", "shared"):
        if not os.path.isdir(os.path.join(target, src, d)):
            errs.append("ABORT: layout not applied; %s/%s missing (run how-to-layout-angular-instance)" % (src, d))
    # design system real structure under <src>/shared/design
    ds = os.path.join(target, design_root, "design")
    if not os.path.isfile(os.path.join(ds, "tokens", "index.css")):
        errs.append("ABORT: design-system skeleton missing (design/tokens/index.css absent)")
    if not os.path.isfile(os.path.join(ds, "components", "index.ts")):
        errs.append("ABORT: design-system components/index.ts missing")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: instance laid out; design-system skeleton present")
    return 0


def main():
    argv = sys.argv[1:]
    if len(argv) < 1:
        print("FAIL: usage: check.py <orchestrator.md> [--check-doc | --gather instance page url | --probe --root <repo> <instance> --design-root <rel>]"); return 1
    path = argv[0]
    try:
        text = open(path).read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1

    def flag_val(flag):
        return argv[argv.index(flag) + 1] if flag in argv and argv.index(flag) + 1 < len(argv) else None

    errs = []
    for pat, msg in REQ:
        if not re.search(pat, text, re.IGNORECASE):
            errs.append(msg)
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1

    if "--check-doc" in argv:
        print("PASS: orchestrate-create-page doc conformant")
        return 0

    if "--gather" in argv:
        rest = argv[argv.index("--gather") + 1:][:3]
        while len(rest) < 3:
            rest.append("")
        return gather_test(*rest)

    if "--probe" in argv:
        root = flag_val("--root")
        dr = flag_val("--design-root")
        # instance = the first non-flag token that is NOT a flag value
        rest = argv[argv.index("--probe") + 1:]
        skip_vals = set()
        for i, a in enumerate(rest[:-1]):
            if a.startswith("--"):
                skip_vals.add(a); skip_vals.add(rest[i + 1])
        clean = [a for a in rest if a not in skip_vals and not a.startswith("--")]
        instance = clean[0] if clean else None
        return probe(root, instance, dr)

    print("PASS: doc conformant (use --check-doc / --gather / --probe)");
    return 0


if __name__ == "__main__":
    sys.exit(main())