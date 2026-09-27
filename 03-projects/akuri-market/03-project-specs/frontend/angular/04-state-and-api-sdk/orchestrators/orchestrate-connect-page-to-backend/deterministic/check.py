#!/usr/bin/env python3
"""Deterministic checker for the orchestrator 'orchestrate-connect-page-to-backend'.

Role 1 — artefact conformance: orchestrator doc declares header, purpose,
preconditions, ordered invocation, bundled rules per step, fixed global gate
order (architecture → engineering → functionality), Socratic negotiation,and no
placeholder.

Role 2 — Socratic sufficiency + structure probe when invoked:
  `--gather <instance> <page> <controller> <crud-ops> <section>` validates the
  gathered conditions (crud-ops = 5 comma-separated api-sdk method suffixes for the
  CRUD set: list,get,create,update,delete); `--probe --root <repo> --app-root <rel>
  <instance> <page>` verifies the instance is bootstrapped, the page skeleton exists,
  and the api-sdk generated client exists. The instance, app-shell and page are NEVER
  assumed: they come from the invocation; if any is missing the probe ABORTS (Socratic
  base rule: no data → no action).

Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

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


def gather_test(instance, page, controller, ops, section):
    errs = []
    if not re.fullmatch(INSTANCE_RE, instance or ""):
        errs.append("ABORT: instance '%s' is not kebab-case" % instance)
    if not re.fullmatch(INSTANCE_RE, page or ""):
        errs.append("ABORT: page '%s' is not kebab-case" % page)
    if not re.fullmatch(r"^[A-Z][A-Za-z0-9]*Service$", controller or ""):
        errs.append("ABORT: controller '%s' must be an api-sdk Service class (e.g. 'AppointmentsService')" % controller)
    # ops: comma-separated api-sdk method suffixes for the CRUD set
    # (list,get,create,update,delete) — order: L,G,C,U,D
    op_list = [o.strip() for o in (ops or "").split(",")]
    if len(op_list) != 5 or any(not re.fullmatch(r"^[A-Za-z][A-Za-z0-9]*$", o) for o in op_list):
        errs.append("ABORT: --crud-ops must be 5 comma-separated method suffixes (list,get,create,update,delete)")
    if not re.fullmatch(INSTANCE_RE, section or ""):
        errs.append("ABORT: section '%s' is not kebab-case" % section)
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    return 0


def probe(root, app_root, instance, page):
    if not root:
        print("FAIL: ABORT — --root is required for the probe; the orchestrator never assumes the monorepo location"); return 1
    if not instance:
        print("FAIL: ABORT — instance is required for the probe; the orchestrator never assumes the instance"); return 1
    if not app_root:
        print("FAIL: ABORT — --app-root is required; the orchestrator never assumes the internal layout"); return 1
    if not page:
        print("FAIL: ABORT — page is required for the probe; the orchestrator never assumes the page"); return 1
    target = os.path.join(root, instance)
    errs = []
    if not os.path.isfile(os.path.join(target, "angular.json")):
        errs.append("ABORT: instance '%s' not bootstrapped (no angular.json)" % instance)
    page_dir = os.path.join(target, app_root, "modules", page)
    for sub in ("business", "integrators", "sections"):
        if not os.path.isdir(os.path.join(page_dir, sub)):
            errs.append("ABORT: page skeleton incomplete; %s/%s missing (run orchestrate-create-page)" % (page, sub))
    sdk = os.path.join(target, app_root, "shared", "api-sdk")
    if not os.path.isdir(os.path.join(sdk, "generated")):
        errs.append("ABORT: api-sdk not generated (run how-to-populate-api-sdk)")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: instance + page skeleton + api-sdk present")
    return 0


def main():
    argv = sys.argv[1:]
    if len(argv) < 1:
        print("FAIL: usage: check.py <orchestrator.md> [--check-doc | --gather instance page controller crud-ops section | --probe --root <repo> --app-root <rel> <instance> <page>]"); return 1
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
        print("PASS: orchestrate-connect-page-to-backend doc conformant")
        return 0

    if "--gather" in argv:
        rest = argv[argv.index("--gather") + 1:][:5]
        while len(rest) < 5:
            rest.append("")
        return gather_test(*rest)

    if "--probe" in argv:
        rest = argv[argv.index("--probe") + 1:]
        if "--root" in rest:
            rest = rest[:rest.index("--root")]
        if "--app-root" in rest:
            rest = rest[:rest.index("--app-root")]
        clean = [a for a in rest if not a.startswith("--")]
        instance = clean[0] if len(clean) > 0 else None
        page = clean[1] if len(clean) > 1 else None
        return probe(flag_val("--root"), flag_val("--app-root"), instance, page)

    print("PASS: doc conformant (use --check-doc / --gather / --probe)")
    return 0


if __name__ == "__main__":
    sys.exit(main())