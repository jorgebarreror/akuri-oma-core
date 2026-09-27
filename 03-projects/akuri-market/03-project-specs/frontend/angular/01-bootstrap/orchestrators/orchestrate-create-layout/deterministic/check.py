#!/usr/bin/env python3
"""Deterministic checker for the orchestrator 'orchestrate-create-layout'.

Role 1 — artefact conformance: orchestrator doc declares header, purpose,
preconditions, ordered invocation, bundled rules per step, fixed global gate
order (architecture → engineering → functionality), Socratic negotiation,and no
placeholder.

Role 2 — Socratic sufficiency + structure probe when invoked: `--gather <instance> <action> <relpath>`
validates the gathered conditions (instance akuri-front, action in add|remove, relpath kebab-case
in scope under core/modules/shared, not design/api-sdk); `--probe` verifies the
instance is bootstrapped + laid out.

Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

VALID_ACTIONS = {"add", "remove"}
SCOPES = ("core", "modules", "shared")
INSTANCE_RE = r"^[a-z0-9]+(?:-[a-z0-9]+)*$"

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


def in_scope(relpath):
    parts = relpath.split("/")
    return len(parts) >= 1 and parts[0] in SCOPES and not relpath.startswith(("shared/design", "shared/api-sdk"))


def gather_test(instance, action, relpath):
    errs = []
    if not re.fullmatch(INSTANCE_RE, instance or ""):
        errs.append("ABORT: instance '%s' is not kebab-case" % instance)
    if action not in VALID_ACTIONS:
        errs.append("ABORT: action '%s' invalid; valid: add|remove" % action)
    if not re.fullmatch(INSTANCE_RE, os.path.basename(relpath or "")):
        errs.append("ABORT: relpath '%s' has a non-kebab basename" % relpath)
    if not in_scope(relpath):
        errs.append("ABORT: '%s' out of scope; only core/modules/shared (not design/api-sdk)" % relpath)
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    return 0


def probe(root, instance, src_root):
    if not root:
        print("FAIL: ABORT — --root is required for the probe; the orchestrator never assumes the monorepo location"); return 1
    if not instance:
        print("FAIL: ABORT — instance is required for the probe; the orchestrator never assumes the instance"); return 1
    target = os.path.join(root, instance, src_root)
    errs = []
    if not os.path.isfile(os.path.join(root, instance, "angular.json")):
        errs.append("ABORT: instance '%s' not bootstrapped (no angular.json)" % instance)
    for d in ("core", "modules", "shared"):
        if not os.path.isdir(os.path.join(target, d)):
            errs.append("ABORT: layout not applied; %s/%s missing (run how-to-layout-angular-instance)" % (src_root, d))
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: instance bootstrapped + laid out")
    return 0


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <orchestrator.md> [--check-doc|--gather instance action relpath|--probe instance]"); return 1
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
        print("PASS: orchestrate-create-layout doc conformant")
        return 0

    if "--gather" in sys.argv[2:]:
        rest = sys.argv[sys.argv.index("--gather") + 1:][:3]
        while len(rest) < 3:
            rest.append("")
        return gather_test(*rest)

    if "--probe" in sys.argv[2:]:
        rest = sys.argv[sys.argv.index("--probe") + 1:]
        root = sys.argv[sys.argv.index("--root") + 1] if "--root" in sys.argv[2:] and sys.argv.index("--root") + 1 < len(sys.argv) else None
        srcr = sys.argv[sys.argv.index("--src-root") + 1] if "--src-root" in sys.argv[2:] and sys.argv.index("--src-root") + 1 < len(sys.argv) else None
        if "--root" in rest:
            rest = rest[:rest.index("--root")]
        if "--src-root" in rest:
            rest = rest[:rest.index("--src-root")]
        instance = next((a for a in rest if not a.startswith("--") and a), None)
        return probe(root, instance, srcr)

    print("PASS: doc conformant (use --check-doc / --gather / --probe)");
    return 0


if __name__ == "__main__":
    sys.exit(main())