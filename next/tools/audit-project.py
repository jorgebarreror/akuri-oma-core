#!/usr/bin/env python3
"""audit-project.py — AUDIT a target Next.js project with the pack's RULES and print a report.

It DISCOVERS the artifacts (the app root + every App Router page) and runs the applicable
gates, aggregating a per-artifact/per-rule verdict. It is the read-only first half of the
AUDIT → ALIGN procedure; the ALIGN half is the constructors (build-instance.py, the
page/module how-tos) plus the gates' `--action=fix`.

Discovery:
  - app root  → instance-conformance · single-notification-channel · no-direct-browser-apis ·
                next-component-filename-pascal-case · next-module-filename-kebab-case ·
                folder-feature-not-type
  - each page → the next-page ruleset (descriptor, business layer, containers, design…)

Usage:
  python3 audit-project.py --path <next project> [--scope all|app|page] [--json] [--quiet]
Exit: 0 all PASS; 1 any FAIL.
"""

import argparse
import json
import subprocess
import sys
from pathlib import Path

PACK = Path(__file__).resolve().parent.parent
RULES = PACK / "rules"
SKIP = ("node_modules", ".next", "dist", "build", ".git")
# Vendored layers (the design system + its UX/support) are NOT app artifacts.
VENDOR = ("/shared/design/", "/shared/ux/", "/design/", "/ux/")

APP_RULES = [
    "instance-conformance",
    "single-notification-channel",
    "no-direct-browser-apis",
    "next-component-filename-pascal-case",
    "next-module-filename-kebab-case",
    "folder-feature-not-type",
]
PAGE_RULES = [
    "page-descriptor-declared",
    "page-conformance-declared",
    "business-layer-structure",
    "state-contract-required",
    "mock-switch-isolated",
    "logic-no-design-import",
    "no-client-fetch-in-page",
    "page-container-single",
    "container-kind-declared",
    "area-role-named",
    "ds-tokens-only",
    "no-raw-img",
]


def gates() -> dict:
    out = {}
    for f in RULES.rglob("deterministic/check-*.py"):
        out[f.name[len("check-"):-len(".py")]] = f
    return out


def run_gate(gate: Path, target: Path):
    r = subprocess.run(
        [sys.executable, str(gate), "--path", str(target)],
        capture_output=True, text=True,
    )
    text = (r.stdout or r.stderr).strip()
    return r.returncode == 0, text


def find_pages(root: Path):
    dirs = set()
    for p in root.rglob("page.tsx"):
        if any(s in p.parts for s in SKIP):
            continue
        if any(v in p.as_posix() for v in VENDOR):
            continue
        dirs.add(p.parent.resolve())
    # A page dir that CONTAINS other pages (e.g. the app root) is not a leaf page: skip it
    # so its gates do not recurse over nested pages.
    leaves = [d for d in dirs if not any(o != d and d in o.parents for o in dirs)]
    return sorted(leaves)


def audit_set(rules, target, g):
    rows = []
    for rule in rules:
        gate = g.get(rule)
        if gate is None:
            continue
        ok, detail = run_gate(gate, target)
        first = "" if ok else next((ln for ln in detail.splitlines() if ln.startswith("FAIL")), detail.splitlines()[0] if detail else "")
        rows.append({"rule": rule, "pass": ok, "detail": first})
    return rows


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit a Next.js project with the pack's rules.")
    ap.add_argument("--path", required=True)
    ap.add_argument("--scope", choices=["all", "app", "page"], default="all")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--quiet", action="store_true")
    args = ap.parse_args()

    root = Path(args.path).resolve()
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1

    g = gates()
    report = {"path": str(root), "app": None, "pages": []}

    if args.scope in ("all", "app"):
        report["app"] = audit_set(APP_RULES, root, g)
    if args.scope in ("all", "page"):
        for page in find_pages(root):
            report["pages"].append({"path": str(page.relative_to(root)), "rules": audit_set(PAGE_RULES, page, g)})

    total = passed = 0
    for row in report.get("app") or []:
        total += 1
        passed += 1 if row["pass"] else 0
    for page in report["pages"]:
        for row in page["rules"]:
            total += 1
            passed += 1 if row["pass"] else 0

    if args.json:
        report["summary"] = {"pass": passed, "fail": total - passed, "total": total}
        print(json.dumps(report, indent=2))
        return 0 if passed == total else 1

    if not args.quiet:
        print(f"AUDIT  {root}")
        if report.get("app") is not None:
            print("  APP")
            for row in report["app"]:
                print(f"    {'PASS' if row['pass'] else 'FAIL'}  {row['rule']}" + (f" — {row['detail']}" if row["detail"] else ""))
        for page in report["pages"]:
            print(f"  PAGE  {page['path']}")
            for row in page["rules"]:
                print(f"    {'PASS' if row['pass'] else 'FAIL'}  {row['rule']}" + (f" — {row['detail']}" if row["detail"] else ""))
    print(f"TOTAL: {passed} PASS / {total - passed} FAIL  ({len(report['pages'])} page(s))")
    return 0 if passed == total else 1


if __name__ == "__main__":
    sys.exit(main())
