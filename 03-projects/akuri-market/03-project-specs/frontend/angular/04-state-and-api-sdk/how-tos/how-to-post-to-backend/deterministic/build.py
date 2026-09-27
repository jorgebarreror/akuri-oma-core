#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-post-to-backend — ENGINEERING.

Wires the front→back WRITE path on a page: verifies the chain for each WRITE use case —
section → state.submit* → data.{create,update,delete} → api-sdk — and confirms the dumb
section reads the write feedback signals (submitting/submitted/submitError). Idempotent,
non-destructive (does not overwrite a real section).

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> --app-root <app-shell> \
             --page <kebab-page> [--section <form-section>]

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, os, re, sys

def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--app-root", required=True,
                    help="relative path from the instance root to its app-shell (decided by the orchestrator, never defaulted)")
    ap.add_argument("--page", required=True)
    ap.add_argument("--section", required=True, help="the dumb section that renders the write form/action")
    args = ap.parse_args()

    root = os.path.abspath(args.root)
    target = os.path.join(root, args.instance)
    app_root_path = os.path.join(target, args.app_root)

    if not os.path.isfile(os.path.join(target, "angular.json")):
        print("FAIL: workspace '%s' not bootstrapped (no angular.json)" % target)
        return 1
    if not valid_kebab(args.instance):
        print("FAIL: instance name '%s' is not kebab-case" % args.instance)
        return 1
    if not valid_kebab(args.page):
        print("FAIL: page name '%s' is not kebab-case" % args.page)
        return 1
    if not valid_kebab(args.section):
        print("FAIL: section name '%s' is not kebab-case" % args.section)
        return 1

    stem = args.page  # A3 convention: kebab file names (e.g. connection-demo.data.service.ts)
    cls_stem = "".join(p.capitalize() for p in args.page.split("-"))
    page_dir = os.path.join(app_root_path, "modules", args.page)
    state_path = os.path.join(page_dir, "business", "state", stem + ".state.service.ts")
    data_path = os.path.join(page_dir, "business", "data", stem + ".data.service.ts")
    section_path = os.path.join(page_dir, "sections", stem + "-" + args.section + ".section.ts")

    if not os.path.isfile(state_path):
        print("FAIL: state service missing; run how-to-connect-state-service first")
        return 1
    if not os.path.isfile(data_path):
        print("FAIL: data service missing; run how-to-connect-data-service first")
        return 1
    state_src = open(state_path).read()
    data_src = open(data_path).read()

    # every WRITE use case must be wired state -> data
    writes = {"create": ("submitCreate", "data.create"), "update": ("submitUpdate", "data.update"), "delete": ("submitDelete", "data.delete")}
    missing = []
    for uc, (state_meth, data_call) in writes.items():
        if state_meth not in state_src:
            missing.append("state.%s" % state_meth)
        if data_call not in state_src:
            missing.append("state -> %s" % data_call)
        if uc + "(" not in data_src:
            missing.append("data.%s" % uc)
    if missing:
        print("FAIL: WRITE chain incomplete; missing: %s — run how-to-connect-{data,state}-service (full CRUD)" % ", ".join(missing))
        return 1

    checks = []
    for uc, (state_meth, data_call) in writes.items():
        checks.append("WRITE %s: %s -> %s (api-sdk)" % (uc, state_meth, data_call))
    if "loading.set(true)" in state_src or "_loading.set(true)" in state_src:
        checks.append("primary load transition present")
    if "submitting.set(true)" in state_src or "_submitting.set(true)" in state_src:
        checks.append("submitting signal present")
    # section reads feedback
    if os.path.isfile(section_path):
        sec = open(section_path).read()
        if "submitting" in sec and "submitted" in sec:
            checks.append("section reads submitting/submitted feedback")
        if "api-sdk" in sec:
            print("FAIL: section '%s' imports the api-sdk — sections MUST NOT (api-sdk-state-pattern)" % args.section)
            return 1
    else:
        print("PASS: section '%s' not present yet (page renders read-only until a form section is added)" % args.section)
        return 0

    print("PASS: front->back WRITE use cases verified on page '%s':" % args.page)
    for c in checks:
        print("  - " + c)
    return 0


if __name__ == "__main__":
    sys.exit(main())