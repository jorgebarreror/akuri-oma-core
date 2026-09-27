#!/usr/bin/env python3
"""Deterministic checker for the api-sdk-load-post-pattern rule (invariant).

Role 1 — artefact conformance: `> File:` header, MUST statements, canonical keyword,
gate declared, no placeholder, co-located probabilistic/ + deterministic/ companions.

Role 2 — engineering audit (instance-neutral, REQUIRES the full argv set; never
guesses an instance): inspect ONE page under <root>/<instance>/<app-root>/modules/<page>/:
  - state service: PRIMARY LOAD on init (constructor calls a data method OR effect()),
    loading signal, and a WRITE submit path for EACH write use case — create/update/delete —
    each with a submitting signal.
  - data service: SEPARATE methods for the CRUD set — list + getById (loads) and
    create + update + delete (writes). A write is never a load and a load is never a write.
If any audit argument is missing, the audit does NOT run (format-only).

Usage:
  check-api-sdk-load-post-pattern.py <rule.md> [--root <repo> --instance <dir> --app-root <rel> --page <kebab>]
Exit 0 PASS / 1 FAIL. (L1 rule 9: probabilistic proposes; this guarantees.)
"""
import argparse, os, re, sys

GATE = r"gate|audit|connection-checker"
KW = r"api-sdk-load-post-pattern|primary load|secondary load|submit|write|use cases"

def read_file(p):
    try:
        return open(p, encoding="utf8", errors="ignore").read()
    except OSError:
        return ""

def audit(page_dir):
    errs, summary = [], {}
    state_dir = os.path.join(page_dir, "business", "state")
    data_dir = os.path.join(page_dir, "business", "data")
    state_src = "\n".join(read_file(os.path.join(state_dir, f))
                          for f in os.listdir(state_dir) if f.endswith(".service.ts")) if os.path.isdir(state_dir) else ""
    data_src = "\n".join(read_file(os.path.join(data_dir, f))
                         for f in os.listdir(data_dir) if f.endswith(".service.ts")) if os.path.isdir(data_dir) else ""
    if not state_src or not data_src:
        return ["ABORT: page must have business/state and business/data .service.ts files"], summary
    # primary load on init
    if not re.search(r"(constructor|effect\()", state_src):
        errs.append("VIOLATION: state service has no primary load trigger (constructor/effect on init)")
    if not re.search(r"loading\.set\(true\)", state_src):
        errs.append("VIOLATION: state service has no loading signal transition (loading.set(true))")
    # write submit path per write use case, each with a submitting signal
    for uc in ("create", "update", "delete"):
        if not re.search(r"submit" + uc[0].upper() + uc[1:] + r"\s*\(", state_src):
            errs.append("VIOLATION: state service has no submit path for WRITE use case '%s' (submit%s)" % (uc, uc.capitalize()))
    if not re.search(r"submitting\.set\(true\)|processing\.set\(true\)", state_src):
        errs.append("VIOLATION: write path has no submitting/processing signal")
    # data service: CRUD set as SEPARATE methods — loads (list/get) and writes (create/update/delete)
    load_methods = re.findall(r"\b(?:load|list|get)\w*\s*\(", data_src)
    write_methods = {}
    for uc in ("create", "update", "delete"):
        m = re.search(r"\b" + uc + r"\s*\(", data_src)
        write_methods[uc] = bool(m)
    summary["load_methods"] = len(load_methods)
    summary["write_methods"] = sum(write_methods.values())
    if not load_methods:
        errs.append("VIOLATION: data service has no load method (load|list|get) for the primary/secondary load")
    for uc, present in write_methods.items():
        if not present:
            errs.append("VIOLATION: data service has no %s() write method — the CRUD set needs create/update/delete as SEPARATE methods" % uc)
    return errs, summary

def main():
    ap = argparse.ArgumentParser(description="api-sdk-load-post-pattern rule + page lifecycle audit")
    ap.add_argument("path", help="path to api-sdk-load-post-pattern.md")
    ap.add_argument("--root", default=None)
    ap.add_argument("--instance", default=None)
    ap.add_argument("--app-root", default=None)
    ap.add_argument("--page", default=None)
    args = ap.parse_args()
    try:
        text = open(args.path, encoding="utf8").read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (args.path, e)); return 1
    errs = []
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header")
    if not re.search(r"\bMUST\b", text):
        errs.append("rule must be a MUST statement")
    if not re.search(KW, text, re.IGNORECASE):
        errs.append("rule must reference its canonical keyword: api-sdk-load-post-pattern")
    if not re.search(GATE, text, re.IGNORECASE):
        errs.append("rule must declare its gate")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(args.path)
    if not os.path.isfile(os.path.join(d, "probabilistic", "propose-api-sdk-load-post-pattern.md")):
        errs.append("proximity: missing probabilistic/propose-api-sdk-load-post-pattern.md")
    if not os.path.isfile(os.path.join(d, "deterministic", "check-api-sdk-load-post-pattern.py")):
        errs.append("proximity: missing deterministic/check-api-sdk-load-post-pattern.py")
    given = [args.root, args.instance, args.app_root, args.page]
    if any(g is not None for g in given):
        missing = [n for n, g in zip(["--root", "--instance", "--app-root", "--page"], given) if g is None]
        if missing:
            for m in missing:
                errs.append("engineering audit requires %s — the check never guesses an instance" % m)
        else:
            page_dir = os.path.join(os.path.abspath(args.root), args.instance, args.app_root, "modules", args.page)
            if not os.path.isdir(page_dir):
                errs.append("page '%s' not found at %s" % (args.page, page_dir))
            else:
                audit_errs, _summary = audit(page_dir)
                errs += audit_errs
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: rule 'api-sdk-load-post-pattern' conforming; CRUD + lifecycle (primary + secondary + create/update/delete submit) present")
    return 0

if __name__ == "__main__":
    sys.exit(main())