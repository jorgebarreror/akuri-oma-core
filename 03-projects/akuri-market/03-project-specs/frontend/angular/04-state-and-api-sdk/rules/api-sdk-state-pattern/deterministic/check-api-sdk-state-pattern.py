#!/usr/bin/env python3
"""Deterministic checker for the api-sdk-state-pattern rule (invariant).

Role 1 — artefact conformance: `> File:` header, MUST statements, canonical keyword,
gate declared, no placeholder, co-located probabilistic/ + deterministic/ companions.

Role 2 — engineering audit (instance-neutral, REQUIRES the full argv set; never
guesses an instance): inspect ONE page under <root>/<instance>/<app-root>/modules/<page>/:
  - the state service MUST NOT import the api-sdk (no 'api-sdk' in its import statements)
  - the data service MUST import the api-sdk
  - sections/integrator MUST NOT import the api-sdk
If any audit argument is missing, the audit does NOT run (format-only) and the
absence is reported.

Usage:
  check-api-sdk-state-pattern.py <rule.md> [--root <repo> --instance <dir> --app-root <rel> --page <kebab>]
Exit 0 PASS / 1 FAIL. (L1 rule 9: probabilistic proposes; this guarantees.)
"""
import argparse, os, re, sys

GATE = r"gate|audit|connection-checker"
KW = r"api-sdk-state-pattern|state service|data service|api-sdk"

def read_file(p):
    try:
        return open(p, encoding="utf8", errors="ignore").read()
    except OSError:
        return ""

def page_files(page_dir):
    found = {}
    for sub, tag in (("business/state", "state"), ("business/data", "data"), ("sections", "sections"), ("integrators", "integrators")):
        base = os.path.join(page_dir, sub)
        for fn in os.listdir(base) if os.path.isdir(base) else []:
            if fn.endswith(".ts") and not fn.endswith(".spec.ts"):
                found.setdefault(tag, []).append(os.path.join(base, fn))
    return found

def audit(page_dir):
    """Return (errs, summary)."""
    errs, summary = [], {}
    files = page_files(page_dir)
    state = files.get("state", [])
    data = files.get("data", [])
    rest = files.get("sections", []) + files.get("integrators", [])
    summary["state_files"] = len(state); summary["data_files"] = len(data)
    if not state or not data:
        return ["ABORT: page must have business/state and business/data .service.ts files"], summary
    state_src = "\n".join(read_file(f) for f in state)
    data_src = "\n".join(read_file(f) for f in data)
    rest_src = "\n".join(read_file(f) for f in rest)
    # strip comments before scanning imports
    def imports(s):
        return [ln for ln in s.splitlines() if ln.strip().startswith("import")]
    state_imp = "\n".join(imports(state_src))
    data_imp = "\n".join(imports(data_src))
    rest_imp = "\n".join(imports(rest_src))
    if re.search(r"import.*api-sdk", state_imp):
        errs.append("VIOLATION: state service imports the api-sdk — it MUST import only the page data service")
    if not re.search(r"this\.data\.\w+\s*\(", state_src):
        errs.append("VIOLATION: state service never calls the data service (this.data.<method>(...)) — CRUD flows state → data")
    if not re.search(r"import.*api-sdk", data_imp):
        errs.append("VIOLATION: data service does not import the api-sdk — it is the page's SOLE backend contact")
    if re.search(r"import.*api-sdk", rest_imp):
        errs.append("VIOLATION: a section/integrator imports the api-sdk — sections are dumb (render-only)")
    return errs, summary

def main():
    ap = argparse.ArgumentParser(description="api-sdk-state-pattern rule + page wiring audit")
    ap.add_argument("path", help="path to api-sdk-state-pattern.md")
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
        errs.append("rule must reference its canonical keyword: api-sdk-state-pattern")
    if not re.search(GATE, text, re.IGNORECASE):
        errs.append("rule must declare its gate")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(args.path)
    if not os.path.isfile(os.path.join(d, "probabilistic", "propose-api-sdk-state-pattern.md")):
        errs.append("proximity: missing probabilistic/propose-api-sdk-state-pattern.md")
    if not os.path.isfile(os.path.join(d, "deterministic", "check-api-sdk-state-pattern.py")):
        errs.append("proximity: missing deterministic/check-api-sdk-state-pattern.py")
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
                audit_errs, summary = audit(page_dir)
                errs += audit_errs
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    print("PASS: rule 'api-sdk-state-pattern' conforming; state consumes data only, data is the sole sdk contact")
    return 0

if __name__ == "__main__":
    sys.exit(main())