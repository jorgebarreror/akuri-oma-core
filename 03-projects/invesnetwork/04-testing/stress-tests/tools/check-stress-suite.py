#!/usr/bin/env python3
"""DETERMINISTIC TOOL: check-stress-suite

Verifies the A2↔A3 coherence of the InvesNetwork stress suite: the declared
endpoint inventory and the required suite files MUST match the real backend
(invesnetwork-backend/test/load/).

Flavors (--action):
    create -> write the declaration manifest (manifest.json) from the A2 set
    audit  -> verify A3 (suite files + config.js endpoint keys + throttler env vars)
    fix    -> re-materialize the manifest from the A2 declaration (then re-audit)

Contract: ENTRY ARGUMENTS in, RESULT out.

Usage:
    python3 tools/check-stress-suite.py --action=audit --path . [--a3-root <dir>]

Exit:
    0 -> PASS
    1 -> FAIL
    2 -> invalid --action value
"""

import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "lib"))
import common as C


def do_create(root: str) -> int:
    path = C.write_manifest(root)
    return C.report(True, [f"manifest written: {path}"])


def do_audit(root: str, a3_root: str) -> int:
    failures = []
    notes = []

    if not os.path.isdir(a3_root):
        return C.report(False, [f"A3 backend not found: {a3_root}"])

    for rel in C.REQUIRED_SUITE_FILES:
        full = os.path.join(a3_root, rel)
        if not os.path.isfile(full):
            failures.append(f"missing suite file: {rel}")

    config = os.path.join(a3_root, "test/load/config.js")
    if os.path.isfile(config):
        keys = C.extract_config_endpoint_keys(config) or []
        missing = [k for k in C.DECLARED_PUBLIC_ENDPOINTS if k not in keys]
        if missing:
            failures.append("config.js missing declared endpoints: " + ", ".join(missing))
        extra = [k for k in keys if k not in C.DECLARED_PUBLIC_ENDPOINTS]
        if extra:
            notes.append("config.js has undeclared endpoints (declare them in 02): "
                         + ", ".join(extra))

    app_module = os.path.join(a3_root, "src/app.module.ts")
    if os.path.isfile(app_module):
        with open(app_module, "r", encoding="utf-8") as handle:
            text = handle.read()
        for var in ("THROTTLE_LIMIT", "THROTTLE_TTL_MS"):
            if var not in text:
                failures.append(f"app.module.ts does not expose {var}")
    else:
        failures.append("missing app.module.ts")

    if failures:
        return C.report(False, failures)
    return C.report(True, ["A2 inventory matches A3 suite"] + notes)


def do_fix(root: str, a3_root: str) -> int:
    path = C.write_manifest(root)
    code = do_audit(root, a3_root)
    if code != C.EXIT_PASS:
        print(f"INFO: manifest regenerated at {path}; A3 still diverges — rebuild A3 first")
    return code


def main() -> int:
    import argparse
    p = argparse.ArgumentParser(description="Check the stress suite A2↔A3 coherence.")
    C.add_common_args(p)
    args = p.parse_args()

    if args.action == "create":
        return do_create(args.path)
    if args.action == "audit":
        return do_audit(args.path, args.a3_root)
    if args.action == "fix":
        return do_fix(args.path, args.a3_root)
    print(f"FAIL: invalid --action value: {args.action}")
    return C.EXIT_BAD_ACTION


if __name__ == "__main__":
    sys.exit(main())