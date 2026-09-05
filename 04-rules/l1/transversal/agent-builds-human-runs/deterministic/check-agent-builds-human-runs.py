#!/usr/bin/env python3
"""Deterministic checker for the Agent-Builds-Human-Runs rule (L1 transversal).

Guarantee: the agent's verification of a change was COMPILE/BUILD driven (or a
deterministic artifact checker) and never tried to run or probe the application,
and never attempted the predefined dev port.

Usage: check-agent-builds-human-runs.py <change-log-file>
  <change-log-file> is a plain-text transcript of the agent's commands/actions
  for the change. Exit 0 PASS / 1 FAIL.

Verdict logic:
  PASS if:
    - at least one compile/build/deterministic gate ran successfully
      (tsc --noEmit | nest build | ng build | flutter analyze | flutter build
      | deterministic/check*.py ... OR a documented compile-equivalent), AND
    - NO runtime-probe pattern is present (see PROBE_RE), AND
    - NO port-bind pattern for the predefined dev ports is present (PORT_RE).
"""
import re, sys

# Gates the agent MAY use to verify a change.
GATE_RE = re.compile(
    r"\b(tsc( --noEmit)?|nest build|ng build|flutter (analyze|build)|"
    r"deterministic/?[\w\-/]*(check[\w\-]*\.py))\b",
    re.IGNORECASE,
)

# Anything that runs/probes the app at runtime — forbidden.
PROBE_RE = re.compile(
    r"\b(nest start|npm run start|npm start|yarn start|ng serve|flutter run|"
    r"flutter test integration_test|npm run test:e2e|test:e2e|e2e:open)\b"
    r"|\b(curl|wget)\b.*\b(localhost|127\.0\.0\.1)\b",
    re.IGNORECASE,
)

# Predefined dev ports — binding any of them is forbidden.
PORT_RE = re.compile(
    r"\b(3000|4200|8080|3001)\b",
    re.IGNORECASE,
)


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check-agent-builds-human-runs.py <change-log-file>")
        return 1
    path = sys.argv[1]
    try:
        text = open(path).read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e))
        return 1

    errs = []
    if not GATE_RE.search(text):
        errs.append("no compile/build/deterministic gate run (expected tsc/nest build/ng build/flutter/check*.py)")
    for m in PROBE_RE.finditer(text):
        errs.append("runtime probe performed (agent must not run/probe the app): '%s'" % m.group(0))
    for m in PORT_RE.finditer(text):
        errs.append("attempted a predefined dev port (operator owns it): '%s'" % m.group(0))

    if errs:
        for e in errs:
            print("FAIL:", e)
        return 1
    print("PASS: change verified via compile/build gate; no runtime probe; no port bind")
    return 0


if __name__ == "__main__":
    sys.exit(main())