#!/usr/bin/env python3
"""Deterministic checker for the orchestrator 'orchestrate-create-angular-instance'.

Role 1 — artefact conformance: the orchestrator doc must declare header, purpose,
preconditions, ordered invocation, bundled rules per step, the fixed global gate
order (architecture → engineering → functionality), Socratic negotiation, and no
placeholder.

Role 2 — THIS IS THE REAL CLI-VERIFICATION when the orchestrator is invoked:
it probes that an Angular CLI is present and usable before the pipeline may
scaffold. It checks, IN ORDER, the global binary, the repo-local binary, and
npx --no-install. Only ONE needs to resolve to a real Angular binary (prints a
version). If none resolves, it prints CLI-MISSING and exits 1 (the orchestrator
must NOT run without the tool).

Role 3 — Socratic sufficiency test: `--gather <name> <style> <url>` validates the
collected conditions of entry (name kebab-case, style must be 'css', url http(s)
and reachable if probed). Invalid → ABORT exit 1.

Exit 0 PASS / 1 FAIL.
"""
import re, sys, os, shutil, subprocess

INSTANCE_NAME_RE = r"^[a-z0-9]+(?:-[a-z0-9]+)*$"
VALID_STYLE = {"css"}
BACKEND_JSON_URL = "http://localhost:3000/api-json"

# ---------- Role 2: CLI verification (the actual probe) ----------
def cli_probe():
    candidates = []
    g = shutil.which("ng")
    if g: candidates.append(("global:ng", [g, "--version"]))
    local = os.path.join(os.getcwd(), "node_modules", ".bin", "ng")
    if os.path.exists(local): candidates.append(("local:node_modules/.bin/ng", [local, "--version"]))
    candidates.append(("npx:--no-install", ["npx", "--no-install", "@angular/cli", "--version"]))
    tried = []
    for label, cmd in candidates:
        try:
            r = subprocess.run(cmd, capture_output=True, text=True, timeout=20)
        except (OSError, subprocess.TimeoutExpired) as e:
            tried.append("%s:ERR(%s)" % (label, e))
            continue
        out = (r.stdout or r.stderr or "").strip()
        tried.append("%s:rc=%s out=%r" % (label, r.returncode, out[:40]))
        if r.returncode == 0 and re.search(r"\d+\.\d+", out):
            return True, "CLI-FOUND(%s -> %s)" % (label, out.splitlines()[0][:40])
    return False, "CLI-MISSING: " + "; ".join(tried)

# ---------- Role 3: Socratic sufficiency test ----------
def gather_test(name, style, url):
    errs = []
    if not re.fullmatch(INSTANCE_NAME_RE, name or ""):
        errs.append("ABORT: instance name '%s' is not kebab-case" % name)
    if style not in VALID_STYLE:
        errs.append("ABORT: style '%s' invalid; system uses css (plain CSS only)" % style)
    if not (url or "").startswith("http://") and not (url or "").startswith("https://"):
        errs.append("ABORT: backend OpenAPI url '%s' is not http(s)" % url)
    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    return 0

# ---------- Role 1: artefact conformance ----------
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

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <orchestrator.md> [--check-doc|--gather name style url]"); return 1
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
        print("PASS: orchestrate-create-angular-instance doc conformant")
        return 0

    if "--gather" in sys.argv[2:]:
        # --gather name style url
        rest = sys.argv[sys.argv.index("--gather") + 1:][:3]
        while len(rest) < 3:
            rest.append("")
        return gather_test(*rest)

    ok, msg = cli_probe()
    print(msg)
    return 0 if ok else 1

if __name__ == "__main__":
    sys.exit(main())