#!/usr/bin/env python3
"""Deterministic checker for the orchestrator 'orchestrate-create-nestjs-instance'.

Role 1 — artefact conformance: the orchestrator doc must declare header, purpose,
preconditions, ordered invocation, bundled rules per step, and the fixed global gate
order (architecture → engineering → functionality), plus no placeholder.

Role 2 — THIS IS THE REAL CLI-VERIFICATION when the orchestrator is invoked:
it probes that a Nest CLI is present and usable before the pipeline may scaffold.
It checks, IN ORDER, the global binary, the repo-local binary, and npx --no-install.
Only ONE needs to resolve to a real Nest binary (prints a version). If none resolves,
it prints CLI-MISSING and exits 1 (the orchestrator must NOT run without the tool).

Exit 0 PASS / 1 FAIL.
"""
import re, sys, os, shutil, subprocess

# ---------- Role 2: CLI verification (the actual probe) ----------
def cli_probe():
    candidates = []
    g = shutil.which("nest")
    if g: candidates.append(("global:nest", [g, "--version"]))
    # repo-local (run from cwd) — node_modules/.bin/nest
    local = os.path.join(os.getcwd(), "node_modules", ".bin", "nest")
    if os.path.exists(local): candidates.append(("local:node_modules/.bin/nest", [local, "--version"]))
    # project-relative ./node_modules/.bin/nest
    local2 = os.path.join(".", "node_modules", ".bin", "nest")
    if os.path.exists(local2) and (local2, ["nest", "--version"]) not in candidates:
        candidates.append(("local:./node_modules/.bin/nest", [local2 if local2 != "node_modules/.bin/nest" else "./node_modules/.bin/nest", "--version"]))
    # npx --no-install (does not download; only resolves if present)
    candidates.append(("npx:--no-install", ["npx", "--no-install", "@nestjs/cli", "--version"]))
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

# ---------- Role 1: artefact conformance ----------
REQ = [
    (r">\s*File:\s*\S+", "missing File: header"),
    (r"purpose", "orchestrator must declare its purpose"),
    (r"preconditions|conditions of entry", "orchestrator must declare its preconditions"),
    (r"ordered invocation|ordered|invokes?|steps", "orchestrator must have an ordered invocation"),
    (r"gate|deterministic|check", "orchestrator must declare a gate per step"),
    (r"bundled rules|governing rules|rules", "orchestrator must bundle governing rules per step"),
    (r"architecture.*engineering.*functionality", "orchestrator must fix the global gate order architecture → engineering → functionality"),
]

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <orchestrator.md>"); return 1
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

    # --check-doc: pure-doc conformance, no CLI probe (uniform with other orchestrators;
    # used by the global gate run to validate only the document).
    if "--check-doc" in sys.argv[2:]:
        print("PASS: orchestrate-create-nestjs-instance doc conformant")
        return 0

    # artefact conformant -> now do the REAL CLI probe (the reason this orchestrator exists)
    ok, msg = cli_probe()
    print(msg)
    return 0 if ok else 1

if __name__ == "__main__":
    sys.exit(main())
