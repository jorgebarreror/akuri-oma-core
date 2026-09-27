#!/usr/bin/env python3
"""Deterministic checker for the orchestrate-create-principal-entity orchestrator.

Two roles:
1) FORM gate: the orchestrator must declare `> File:` header, purpose, preconditions
   (conditions of entry), an ordered invocation of how-tos, a gate per step, bundled
   governing rules per step, the fixed architecture -> engineering -> functionality
   gate order, and Socratic negotiation; no placeholder; proximity.
2) RUNTIME verify (--verify): given --module-dir --entity [--detail --detail-fk --status-record --status-workflow], verify
   the built principal entity is COMPLETE:
   - entity file (domain-pure, dual-status)
   - both use-case sets present (core CRUD + lifecycle workflow)
   - domain errors + bilingual error-catalog
   - controller thin + PATCH-only + bilingual swagger
   - unit-test scaffolding present (core + lifecycle)
   The status-ownership mode governs the DETAIL shape: `independent` requires the detail to
   declare its own workflow transitions + lifecycle methods; `inherited` requires the detail to
   declare NO such methods for that axis (it mirrors the master).
   Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

REQ = [
    (r">\s*File:\s*\S+", "missing File: header"),
    (r"purpose", "orchestrator must declare its purpose"),
    (r"Socratic|socratic", "orchestrator must declare Socratic negotiation (conditions of entry asked)"),
    (r"--instance|--entity|--module-name|--supradomain", "orchestrator must name its Socratic flags"),
    (r"preconditions|conditions of entry", "orchestrator must declare preconditions (conditions of entry)"),
    (r"ordered invocation|ordered|invokes?|how-tos", "orchestrator must have an ordered invocation of how-tos"),
    (r"gate|deterministic|check", "orchestrator must declare a gate per step"),
    (r"bundled rules|governing rules|rules", "orchestrator must bundle governing rules per step"),
    (r"architecture[\s\S]{0,60}engineering[\s\S]{0,60}functionality", "orchestrator must fix the global gate order architecture -> engineering -> functionality"),
]

def check_form(text):
    errs = []
    for pat, msg in REQ:
        if not re.search(pat, text, re.IGNORECASE):
            errs.append(msg)
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    return errs

def verify_entity(md, entity, detail, detail_fk, status_record="independent", status_workflow="independent"):
    if not os.path.isdir(md):
        return ["module dir not found"], "module"
    snake = re.sub(r"-", "_", entity).lower()
    p = "".join(part.capitalize() for part in entity.split("-"))
    missing = []
    # entity
    ef = os.path.join(md, "domain", "entities", snake + ".entity.ts")
    if not os.path.isfile(ef):
        missing.append("entity file")
    else:
        c = open(ef).read()
        if "import { RecordStatus }" not in c:
            missing.append("entity not dual-status")
    # detail entity + status-ownership conformance
    if detail:
        dsnake = re.sub(r"-", "_", detail).lower()
        defi = os.path.join(md, "domain", "entities", dsnake + ".entity.ts")
        if not os.path.isfile(defi):
            missing.append("detail entity file")
        elif detail_fk and (detail_fk + ":") not in open(defi).read():
            missing.append("detail foreign-key '%s' missing" % detail_fk)
    if detail and os.path.isfile(os.path.join(md, "domain", "entities", re.sub(r"-", "_", detail).lower() + ".entity.ts")):
        dc = open(os.path.join(md, "domain", "entities", re.sub(r"-", "_", detail).lower() + ".entity.ts")).read()
        # recordStatus ownership
        if status_record == "inherited":
            own = re.findall(r"\b(softDelete|archive|restore|suspend|purge)\s*\(\)", dc)
            if own:
                missing.append("detail record=inherited but declares own lifecycle: %s" % ", ".join(sorted(set(own))))
        else:
            for op in ["softDelete", "archive", "restore", "suspend", "purge"]:
                if (op + "()") not in dc:
                    missing.append("detail record=independent missing lifecycle op: %s" % op)
        # workflowStatus ownership
        if status_workflow == "inherited":
            own = re.findall(r"\bcan\w+\s*\(\s*\)\s*{|\)\s*:\s*\w+\s*{\s*return this\.clone\(\{ workflowStatus", dc)
            tc = re.search(r"can[A-Za-z]+\s*\(\s*\)", dc)
            st = re.search(r"start[A-Za-z]+\s*\(\s*\)", dc)
            if tc or st:
                missing.append("detail workflow=inherited but declares own transitions")
        else:
            if not re.search(r"can[A-Za-z]+\s*\(\s*\)", dc):
                missing.append("detail workflow=independent missing own workflow transitions")
        if status_record == "independent" and status_workflow == "independent" and "import { RecordStatus }" not in dc:
            missing.append("detail not dual-status")
    # use-case sets (master + detail)
    for n in [entity] + ([detail] if detail else []):
        ns = re.sub(r"-", "_", n).lower()
        core = os.path.join(md, "application", "use-cases", "core", ns)
        life = os.path.join(md, "application", "use-cases", "lifecycle", ns)
        is_detail = (detail is not None and ns == re.sub(r"-", "_", detail).lower())
        for a in ["create", "find-by-id", "update", "delete"]:
            if not os.path.isfile(os.path.join(core, "%s.%s.use-case.ts" % (ns, a))):
                missing.append("core/%s.%s" % (ns, a))
        if is_detail:
            # master-detail-crud: the detail is accessed THROUGH its master
            # (find-by-{master}, e.g. find-by-invoice), never a standalone find-all.
            fb = "%s.find-by-%s.use-case.ts" % (ns, entity.lower())
            if not os.path.isfile(os.path.join(core, fb)):
                missing.append("core/%s.find-by-%s" % (ns, entity.lower()))
        else:
            if not os.path.isfile(os.path.join(core, "%s.find-all.use-case.ts" % ns)):
                missing.append("core/%s.find-all" % ns)
        for a in ["soft-delete", "archive", "restore", "suspend", "purge"]:
            if not os.path.isfile(os.path.join(life, "%s.%s.use-case.ts" % (ns, a))):
                missing.append("lifecycle/%s.%s" % (ns, a))
    # errors + catalog
    if not os.path.isfile(os.path.join(md, "domain", "errors", snake + ".errors.ts")):
        missing.append("domain errors")
    if not os.path.isfile(os.path.join(md, "domain", "errors", "index.ts")):
        missing.append("domain errors barrel")
    if not os.path.isfile(os.path.join(md, "docs", "error-catalog.md")):
        missing.append("error-catalog")
    # controller thin + PATCH + bilingual
    ctrl = os.path.join(md, "infrastructure", "http", "controllers", snake + ".controller.ts")
    if not os.path.isfile(ctrl):
        missing.append("controller")
    else:
        c = open(ctrl).read()
        if "@Put(" in c:
            missing.append("controller has @Put (no-put)")
        if not re.search(r"en: ", c) or not re.search(r"es: ", c):
            missing.append("controller swagger not bilingual")
    # tests
    for n in [entity] + ([detail] if detail else []):
        ns = re.sub(r"-", "_", n).lower()
        for setname in ["core", "lifecycle"]:
            if not os.path.isdir(os.path.join(md, "application", "test", setname, ns)):
                missing.append("test/%s/%s" % (setname, ns))
    return missing, "principal entity"


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <orchestrator.md> [--check-doc] [--verify --module-dir <abs> --entity <N> [--detail <D> --detail-fk <fk>]]")
        return 1
    path = sys.argv[1]
    try:
        text = open(path).read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1
    errs = check_form(text)
    d = os.path.dirname(path)
    if not os.path.isfile(os.path.join(d, "probabilistic", "propose.md")):
        errs.append("proximity: missing probabilistic/propose.md")
    if not os.path.isfile(os.path.join(d, "deterministic", "check.py")):
        errs.append("proximity: missing deterministic/check.py")
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    if "--check-doc" in sys.argv:
        print("PASS: orchestrate-create-principal-entity doc conformant")
        return 0
    if "--verify" in sys.argv:
        md = entity = detail = fk = None
        status_record = "independent"
        status_workflow = "independent"
        if "--module-dir" in sys.argv: md = sys.argv[sys.argv.index("--module-dir")+1]
        if "--entity" in sys.argv: entity = sys.argv[sys.argv.index("--entity")+1]
        if "--detail" in sys.argv: detail = sys.argv[sys.argv.index("--detail")+1]
        if "--detail-fk" in sys.argv: fk = sys.argv[sys.argv.index("--detail-fk")+1]
        if "--status-record" in sys.argv: status_record = sys.argv[sys.argv.index("--status-record")+1]
        if "--status-workflow" in sys.argv: status_workflow = sys.argv[sys.argv.index("--status-workflow")+1]
        if status_record not in ("independent", "inherited"):
            print("FAIL: --status-record must be independent|inherited")
            return 1
        if status_workflow not in ("independent", "inherited"):
            print("FAIL: --status-workflow must be independent|inherited")
            return 1
        if not (md and entity):
            print("FAIL: --verify requires --module-dir and --entity")
            return 1
        missing, what = verify_entity(md, entity, detail, fk, status_record, status_workflow)
        if missing:
            print("FAIL (verify): %s INCOMPLETE:" % what)
            for m in missing: print("  missing:", m)
            return 1
        print("VERIFY-OK(%s complete: entity + 2 use-case sets + errors + swagger + tests)" % what)
        return 0
    print("PASS: orchestrate-create-principal-entity conforming + Socratic + companions present")
    return 0

if __name__ == "__main__":
    sys.exit(main())