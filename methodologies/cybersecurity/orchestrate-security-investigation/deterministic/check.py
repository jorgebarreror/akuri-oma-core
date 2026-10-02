#!/usr/bin/env python3
"""Deterministic CHECKER + DRIVER for the orchestrate-security-investigation tool.

Evaluates EXISTING cybersecurity risks (static analysis of the real repo) and POTENTIAL
cybersecurity risks (threat model T1–T8) for any project on the Firebase + Google Cloud stack.
It is an ORCHESTRATOR: each STEP invokes a SINGLE-PURPOSE deterministic tool under tools/,
collects findings per severity, scores the threat map, syncs the risk register, and
materializes the immutable snapshot security-investigation-<ts>/.

Roles:
1) FORM gate: `check.py <orchestrate-security-investigation.md>` validates the document
   declares File header, purpose, Socratic flags, preconditions, the 11-step ordered
   invocation, per-step tools, severities, entry conditions, snapshot report, register sync.
   No placeholders.
2) RUNTIME driver: `check.py --repo <path> [--ts YYYYMMDD-HHMMSS] [--evidence <dir>]`
   runs the investigation end-to-end. Exit 0 PASS (gate + register rules) / 1 FAIL.

Usage:
    check.py <orchestrate-security-investigation.md>          (form gate only)
    check.py --repo <path> [--ts YYYYMMDD-HHMMSS] [--evidence <dir>]
"""
import argparse
import datetime
import json
import os
import re
import subprocess
import sys

TOOLS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tools")
sys.path.insert(0, TOOLS)
import lib  # noqa: E402

STEPS = [
    (1, "locate-firebase-surfaces", "01-locate-assets", "scan-firebase-surfaces.py"),
    (2, "enumerate-dependencies", "02-enumerate-deps", "scan-dependencies.py"),
    (3, "inventory-secrets", "03-inventory-secrets", "scan-secrets.py"),
    (4, "audit-deny-by-default-rules", "04-audit-rules", "audit-deny-by-default.py"),
    (5, "audit-backend-authorization", "05-audit-authz", "audit-backend-authz.py"),
    (6, "audit-input-validation", "06-audit-input", "audit-input-validation.py"),
    (7, "audit-secret-leak", "07-audit-leak", "audit-secret-leak.py"),
    (8, "audit-pinned-dependencies", "08-audit-deps", "audit-pinned-deps.py"),
    (9, "score-threat-map", "09-threat-map", "score-threats.py"),
    (10, "sync-risk-register", "10-register-sync", "sync-risk-register.py"),
    (11, "report", "11-report", "check-investigation-summary.py"),
]

REQ_FORM = [
    (r">\s*File:\s*\S+", "missing File: header"),
    (r"orchestrator|ORCHESTRATOR", "must declare it is an orchestrator"),
    (r"USE MODES|USE_MODE", "must declare the use modes"),
    (r"STEP 01|STEP 01", "must declare STEP 01"),
    (r"STEP 11|STEP 11", "must declare STEP 11"),
    (r"T1|T2|T3|T4|T5|T6|T7|T8", "must declare the threat model T1–T8"),
    (r"--repo", "must declare the --repo flag"),
    (r"preconditions|conditions of entry|Entry Conditions", "must declare entry conditions"),
    (r"CONFIRM EXISTENCE", "steps must open with CONFIRM EXISTENCE"),
    (r"USE TOOL", "steps must invoke tools via USE TOOL"),
    (r"ABORT|CRITICAL|WARNING|INFO", "must declare the severities"),
    (r"REPORT STEP", "steps must close with REPORT STEP"),
    (r"security-investigation-", "must declare the snapshot naming"),
    (r"risk register|register", "must declare the register sync"),
    (r"00-summary\.md", "must declare the snapshot summary"),
    (r"deterministic|gate", "must declare a deterministic gate"),
]


def check_form(text):
    errs = []
    for pat, msg in REQ_FORM:
        if not re.search(pat, text, re.IGNORECASE):
            errs.append(msg)
    if re.search(r"_fill here_|TODO:|TBD", text):
        errs.append("contains placeholder (_fill here_/TODO)")
    for n, name, _folder, _tool in STEPS:
        if f"STEP {n:02d}" not in text:
            errs.append(f"missing STEP {n:02d} ({name})")
    return errs


def run(cmd, timeout=300, cwd=None):
    proc = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout, cwd=cwd)
    return proc.returncode, (proc.stdout + proc.stderr)


def parse_findings(output):
    """Parse tool output lines `SEVERITY|message` into findings; return (findings, exit_code)."""
    findings = []
    worst = lib.EXIT_PASS
    for line in output.splitlines():
        if "|" not in line:
            continue
        sev, msg = line.split("|", 1)
        if sev in (lib.SEV_CRITICAL, lib.SEV_WARNING, lib.SEV_INFO):
            findings.append({"severity": sev, "detail": msg})
            if sev == lib.SEV_CRITICAL:
                worst = lib.EXIT_FAIL
    return findings, worst


def tool_path(folder, tool):
    return os.path.join(TOOLS, folder, tool)


def write_snapshot(evidence_root, ts, step_results, threat_rows, exit_code):
    snap = os.path.join(evidence_root, f"security-investigation-{ts}")
    os.makedirs(snap, exist_ok=False)
    lines = [
        f"# Security Investigation — {ts}",
        "",
        f"> snapshot: {snap} · date: {datetime.datetime.now().isoformat(timespec='seconds')} UTC",
        f"> method: `orchestrate-security-investigation.md`, STEPS 01-11",
        f"> gate verdict: {'PASS' if exit_code == 0 else 'FAIL'} (exit {exit_code})",
        "",
        "## Step-by-step verdict",
        "",
        "| step | name | status | findings |",
        "|------|------|--------|----------|",
    ]
    for n, name, _f, _t, status, findings in step_results:
        lines.append(f"| {n:02d} | {name} | {status} | {len(findings)} |")
    lines += ["", "## Findings", "", "| step | severity | detail |", "|------|----------|--------|"]
    for n, name, _f, _t, _status, findings in step_results:
        for f in findings:
            lines.append(f"| {n:02d} | {f['severity']} | {f['detail']} |")
    lines += ["", "## Threat map", "", "| asset | threat | L | I | score | band | detail |",
              "|-------|--------|---|---|-------|------|--------|"]
    for r in threat_rows:
        lines.append(f"| {r['asset']} | {r['threat']} | {r['L']} | {r['I']} | {r['score']} | {r['band']} | {r.get('name', r.get('detail', ''))} |")
    lines += ["", "## REPORT STEP 11: END"]
    with open(os.path.join(snap, "00-summary.md"), "w") as fh:
        fh.write("\n".join(lines) + "\n")
    with open(os.path.join(snap, "findings.json"), "w") as fh:
        json.dump({"exit": exit_code, "steps": step_results, "threats": threat_rows}, fh, indent=2)
    return snap


def run_investigation(repo, ts, evidence_root):
    os.makedirs(evidence_root, exist_ok=True)
    work = os.path.join(evidence_root, ".work")
    os.makedirs(work, exist_ok=True)
    assets_json = os.path.join(work, "assets.json")
    deps_json = os.path.join(work, "deps.json")
    secrets_json = os.path.join(work, "secrets.json")
    threats_json = os.path.join(work, "threats.json")

    step_results = []
    threats = []

    def step_done(n, name, status, findings):
        step_results.append((n, name, "", "", status, findings))

    # STEP 01 locate
    rc, out = run(["python3", tool_path("01-locate-assets", "scan-firebase-surfaces.py"), repo,
                   "--out", assets_json])
    findings, worst = parse_findings(out)
    assets = lib.load_json(assets_json, {"surfaces": []})
    step_done(1, "locate-firebase-surfaces", "PASS" if rc == 0 else "FAIL", findings)

    # STEP 02 deps
    rc, out = run(["python3", tool_path("02-enumerate-deps", "scan-dependencies.py"), repo,
                   "--out", deps_json])
    findings, worst = parse_findings(out)
    step_done(2, "enumerate-dependencies", "PASS" if rc == 0 else "FAIL", findings)

    # STEP 03 secrets
    rc, out = run(["python3", tool_path("03-inventory-secrets", "scan-secrets.py"), repo,
                   "--out", secrets_json])
    findings, worst = parse_findings(out)
    step_done(3, "inventory-secrets", "PASS" if rc == 0 else "FAIL", findings)

    # STEP 04 deny-by-default per located ruleset
    findings04 = []
    worst04 = lib.EXIT_PASS
    for surf in assets.get("surfaces") or []:
        base = os.path.basename(surf)
        if base not in ("firestore.rules", "storage.rules"):
            continue
        fpath = os.path.join(repo, surf)
        for tool in ("audit-deny-by-default.py", "audit-wildcard-allow.py"):
            rc, out = run(["python3", tool_path("04-audit-rules", tool), fpath])
            fs, w = parse_findings(out)
            findings04 += fs
            worst04 = max(worst04, w)
    # dataconnect surfaces
    for surf in assets.get("surfaces") or []:
        if not (surf.endswith("dataconnect.yaml") or ".gql" in surf):
            continue
        rc, out = run(["python3", tool_path("04-audit-rules", "audit-dataconnect-authz.py"),
                       os.path.join(repo, surf)])
        fs, w = parse_findings(out)
        findings04 += fs
        worst04 = max(worst04, w)
    step_done(4, "audit-deny-by-default-rules", "PASS" if worst04 == 0 else "FAIL", findings04)

    # STEP 05 backend authz (scan controllers dirs best-effort)
    findings05 = []
    worst05 = lib.EXIT_PASS
    ctrl = _find_controller_dirs(repo)
    if ctrl:
        for d in ctrl:
            rc, out = run(["python3", tool_path("05-audit-authz", "audit-backend-authz.py"), d])
            fs, w = parse_findings(out)
            findings05 += fs
            worst05 = max(worst05, w)
    step_done(5, "audit-backend-authorization", "PASS" if worst05 == 0 else "FAIL", findings05)

    # STEP 06 input validation
    findings06 = []
    worst06 = lib.EXIT_PASS
    for d in ctrl if ctrl else []:
        rc, out = run(["python3", tool_path("06-audit-input", "audit-input-validation.py"), d])
        fs, w = parse_findings(out)
        findings06 += fs
        worst06 = max(worst06, w)
    step_done(6, "audit-input-validation", "PASS" if worst06 == 0 else "FAIL", findings06)

    # STEP 07 secret leak (logs + error filters)
    findings07 = []
    worst07 = lib.EXIT_PASS
    leak_targets = [f for f in lib.walk_files(repo) if _is_leak_target(f)]
    for f in leak_targets[:50]:
        rc, out = run(["python3", tool_path("07-audit-leak", "audit-secret-leak.py"),
                       os.path.join(repo, f)])
        fs, w = parse_findings(out)
        findings07 += fs
        worst07 = max(worst07, w)
    step_done(7, "audit-secret-leak", "PASS" if worst07 == 0 else "FAIL", findings07)

    # STEP 08 pinned deps
    findings08 = []
    worst08 = lib.EXIT_PASS
    rc, out = run(["python3", tool_path("08-audit-deps", "audit-pinned-deps.py"), deps_json])
    fs, w = parse_findings(out)
    findings08 += fs
    worst08 = max(worst08, w)
    step_done(8, "audit-pinned-dependencies", "PASS" if worst08 == 0 else "FAIL", findings08)

    # STEP 09 threat map
    rc, out = run(["python3", tool_path("09-threat-map", "score-threats.py"),
                   assets_json, secrets_json, deps_json, "--out", threats_json])
    findings09, worst09 = parse_findings(out)
    for line in out.splitlines():
        row = lib.parse_threat_row(line)
        if row:
            threats.append(row)
    step_done(9, "score-threat-map", "PASS" if rc == 0 else "FAIL", findings09)

    # STEP 10 register sync (project risk register)
    findings10 = []
    worst10 = lib.EXIT_PASS
    register = os.path.join(repo, "risk", "README.md")
    if os.path.isfile(register):
        rc, out = run(["python3", tool_path("10-register-sync", "sync-risk-register.py"), register])
        fs, w = parse_findings(out)
        findings10 += fs
        worst10 = max(worst10, w)
    else:
        findings10.append({"severity": lib.SEV_WARNING, "detail": "no risk register found — create per risk/README.md §2"})
    step_done(10, "sync-risk-register", "PASS" if worst10 == 0 else "FAIL", findings10)

    # STEP 11 report
    critical = sum(1 for _n, _name, _f, _t, _s, fs in step_results
                   for f in fs if f["severity"] == lib.SEV_CRITICAL)
    exit_code = 1 if critical else 0
    snap = write_snapshot(evidence_root, ts, step_results, threats, exit_code)
    rc, out = run(["python3", tool_path("11-report", "check-investigation-summary.py"),
                   os.path.join(snap, "00-summary.md")])
    findings11, worst11 = parse_findings(out)
    step_results.append((11, "report", "", "", "PASS" if rc == 0 else "FAIL", findings11))

    print(f"== SECURITY INVESTIGATION {ts} ==")
    for n, name, _f, _t, status, fs in step_results:
        print(f"  STEP {n:02d} {name:<32} {status}  ({len(fs)} findings)")
    print(f"  critical={critical}  snapshot={snap}")
    if critical:
        print(f"FAIL: {critical} critical finding(s). Remediate and re-run from STEP 01.")
        return 1
    print("PASS: no critical findings.")
    return 0


def _find_controller_dirs(repo):
    found = []
    for rel in lib.walk_files(repo, globs=["*.controller.ts", "controllers"]):
        if rel.endswith("controller.ts"):
            d = os.path.dirname(os.path.join(repo, rel))
            if d not in found:
                found.append(d)
    return found[:10]


def _is_leak_target(rel):
    base = os.path.basename(rel).lower()
    return base.endswith(".log") or re.search(r"(filter|error|exception|middleware)", base, re.I)


def main():
    if len(sys.argv) >= 2 and sys.argv[1].endswith(".md"):
        text = open(sys.argv[1]).read()
        errs = check_form(text)
        if errs:
            print("FAIL: form gate")
            for e in errs:
                print("  -", e)
            return 1
        print("PASS: form gate (orchestrate-security-investigation.md)")
        return 0
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--repo", required=True)
    ap.add_argument("--ts", default=None)
    ap.add_argument("--evidence", default=None)
    args = ap.parse_args()
    if not os.path.isdir(args.repo):
        print(f"ABORT: --repo is not a directory: {args.repo}")
        return 1
    ts = args.ts or datetime.datetime.utcnow().strftime("%Y%m%d-%H%M%S")
    if not re.fullmatch(r"\d{8}-\d{6}", ts):
        print("ABORT: --ts must be YYYYMMDD-HHMMSS")
        return 1
    evidence = args.evidence or os.path.join(args.repo, ".security-investigations")
    snap = os.path.join(evidence, f"security-investigation-{ts}")
    if os.path.exists(snap):
        print(f"ABORT: snapshot already exists (idempotence): {snap}")
        return 1
    return run_investigation(args.repo, ts, evidence)


if __name__ == "__main__":
    sys.exit(main())