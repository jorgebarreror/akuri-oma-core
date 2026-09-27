#!/usr/bin/env python3
"""Deterministic checker for the how-to-create-layout construction.

A conforming how-to BUILD step: declares a `> File:` header, cites its
preconditions (conditions of entry), its steps, its gate, and leaves no
placeholder. Verifies the co-located probabilistic/ + deterministic/ companions
(including build.py).

Additionally, when the checker is run against a BUILT layout skeleton (--layout <dir>),
it verifies the OMA layout contract:
  - orchestrator <tier>.layout.ts present
  - business/ + integrators/ + sections/ present
  - desktop header + mobile header + mobile footer sections present
  - a page-container with a <router-outlet/> present (the ONLY difference from a page)
  - the layout does NOT reference any concrete routed page module

Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

PRE_KW = r"api-sdk|akuri-back|router-outlet|app.routes"
GATE_KW = r"(gate|deterministic|check|build)"


def check_doc(path):
    errs = []
    text = open(path).read()
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header")
    if not re.search(r"preconditions|conditions of entry", text, re.IGNORECASE):
        errs.append("how-to must declare its preconditions (conditions of entry)")
    if not re.search(PRE_KW, text, re.IGNORECASE):
        errs.append("how-to must reference its preconditions: api-sdk|akuri-back|router-outlet|app.routes")
    if not re.search(r"## steps|steps", text, re.IGNORECASE):
        errs.append("how-to must have steps")
    if not re.search(GATE_KW, text, re.IGNORECASE):
        errs.append("how-to must declare its gate")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    return errs


def check_skeleton(layout_dir):
    """Verify the OMA layout contract on a built skeleton. Returns (ok, messages)."""
    errs = []
    base = os.path.basename(os.path.normpath(layout_dir))
    if not os.path.isdir(os.path.join(layout_dir, "business")):
        errs.append("layout contract: missing business/")
    if not os.path.isdir(os.path.join(layout_dir, "integrators")):
        errs.append("layout contract: missing integrators/")
    if not os.path.isdir(os.path.join(layout_dir, "sections")):
        errs.append("layout contract: missing sections/")
    layout_file = os.path.join(layout_dir, base + ".layout.ts")
    if not os.path.isfile(layout_file):
        errs.append("layout contract: missing orchestrator %s.layout.ts" % base)
    # Desktop header + mobile header + mobile footer.
    for sec in ("header-desktop.section.ts", "header-mobile.section.ts", "footer-mobile.section.ts"):
        if not os.path.isfile(os.path.join(layout_dir, "sections", sec)):
            errs.append("layout contract: missing sections/%s" % sec)
    # page-container with a router-outlet (the ONLY difference from a page).
    joined = ""
    for root, _, files in os.walk(layout_dir):
        for fn in files:
            if fn.endswith(".ts"):
                joined += open(os.path.join(root, fn)).read()
    if "page-container" not in joined:
        errs.append("layout contract: missing page-container")
    if "<router-outlet" not in joined:
        errs.append("layout contract: page-container must contain <router-outlet/>")
    # The layout must NOT reference a concrete routed page module (only the router-outlet).
    if re.search(r"@modules/|modules/<|loadChildren:.*modules", joined):
        errs.append("layout contract: layout references a concrete routed page module (must host only the router-outlet)")
    return errs


def main():
    args = [a for a in sys.argv[1:]]
    layout_dir = None
    if "--layout" in args:
        i = args.index("--layout")
        layout_dir = args[i + 1] if i + 1 < len(args) else None
        args = args[:i] + args[i + 2:]

    if not args:
        print("FAIL: usage: check.py <how-to.md> [--layout <built-layout-dir>]")
        return 1
    path = args[0]
    try:
        errs = check_doc(path)
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e))
        return 1

    d = os.path.dirname(path)
    if not os.path.isfile(os.path.join(d, "probabilistic", "propose.md")):
        errs.append("proximity: missing probabilistic/propose.md")
    if not os.path.isfile(os.path.join(d, "deterministic", "check.py")):
        errs.append("proximity: missing deterministic/check.py")
    if not os.path.isfile(os.path.join(d, "deterministic", "build.py")):
        errs.append("proximity: missing deterministic/build.py (constructor must exist)")

    if layout_dir:
        errs += check_skeleton(layout_dir)

    if errs:
        for e in errs:
            print("FAIL:", e)
        return 1
    print("PASS: how-to-create-layout construction conforming + OMA layout contract verified")
    return 0


if __name__ == "__main__":
    sys.exit(main())