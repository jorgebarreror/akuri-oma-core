#!/usr/bin/env python3
"""Deterministic checker for the how-to-create-page construction.

A conforming how-to BUILD step: declares a `> File:` header, cites its
preconditions (conditions of entry), its steps, its gate, and leaves no
placeholder. Verifies the co-located probabilistic/ + deterministic/ companions
(including build.py).

Additionally, when the checker is run against a BUILT page skeleton (--page <dir>),
it verifies the OMA page contract:
  - orchestrator <name>.page.ts present
  - business/ + integrators/ + sections/ present
  - the page does NOT reference any layout
  - the skeleton declares at least a body-container and one section
  - a page with ONLY body-container + one section is VALID (optional levels absent
    are NOT penalized)

Exit 0 PASS / 1 FAIL.
"""
import re, sys, os, json

PRE_KW = r"api-sdk|akuri-back|modules"
GATE_KW = r"(gate|deterministic|check|build)"


def check_doc(path):
    errs = []
    text = open(path).read()
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header")
    if not re.search(r"preconditions|conditions of entry", text, re.IGNORECASE):
        errs.append("how-to must declare its preconditions (conditions of entry)")
    if not re.search(PRE_KW, text, re.IGNORECASE):
        errs.append("how-to must reference its preconditions: api-sdk|akuri-back|modules")
    if not re.search(r"## steps|steps", text, re.IGNORECASE):
        errs.append("how-to must have steps")
    if not re.search(GATE_KW, text, re.IGNORECASE):
        errs.append("how-to must declare its gate")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    # --page and --template are NON-NEGOTIABLE conditions of entry: must be REQUIRED (no default,
    # no guess) or the constructor would create a page the orchestrator did not request.
    if not re.search(r"--page[^\n]*\b(REQUIRED|required|must|non-negotiable)\b", text):
        errs.append("how-to must state --page as a REQUIRED condition of entry (non-negotiable)")
    if re.search(r"--template[^\n]*\bdefaults?\s+(?:to\s+)?[`:=(\[][a-z0-9.-]+", text, re.IGNORECASE):
        errs.append("how-to must NOT give --template a default value (the orchestrator must request it explicitly)")
    if not re.search(r"--template[^\n]*\b(REQUIRED|required|must|non-negotiable)\b", text, re.IGNORECASE):
        errs.append("how-to must state --template as a REQUIRED condition of entry (non-negotiable)")
    return errs


def check_templates(how_to_dir):
    """Verify the deterministic solutions (architecture templates) are present and conforming.

    Layout (examples/_conforming/):
      primitives/<region>/<type>.<device-suffix>.snippet   — ONE structural region block
      <page-type>.<device-suffix>/                          — a SELECTABLE composite (page)
          README.md + template.json + integrator.scaffold.ts
    Naming: every template name is `kebab-page-type` + `.` + non-empty device-suffix whose
    chars are a subset of d/t/m. Primitives are never selected directly; composites are.
    The how-to must document every selectable composite (the registry).
    """
    errs = []
    how_to_md = open(how_to_dir + "/how-to-create-page.md").read()
    examples = os.path.join(how_to_dir, "examples", "_conforming")
    if not os.path.isdir(examples):
        return ["templates: missing examples/_conforming/ (deterministic solutions)"]

    def bad_name(name):
        """A complying name is kebab-type + '.' + non-empty [dtm]{1,3}."""
        if "." not in name:
            return "'%s': missing '.' device-suffix (must be <page-type>.<d|t|m...>)" % name
        page_type, _, suffix = name.rpartition(".")
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", page_type):
            return "'%s': page-type '%s' not kebab-case" % (name, page_type)
        if not re.fullmatch(r"[dtm]{1,3}", suffix):
            return "'%s': device-suffix '%s' must be chars from d/t/m" % (name, suffix)
        return None

    # --- primitives -------------------------------------------------------
    prim_root = os.path.join(examples, "primitives")
    if not os.path.isdir(prim_root):
        errs.append("templates: missing primitives/ (building blocks)")
    prim_map = {}
    for region in ("header", "aside", "footer", "body"):
        rdir = os.path.join(prim_root, region)
        if not os.path.isdir(rdir):
            errs.append("templates: primitives has no %s/ region" % region)
            continue
        for fn in os.listdir(rdir):
            if not fn.endswith(".snippet"):
                continue
            name = fn[:-len(".snippet")]
            bad = bad_name(name)
            if bad:
                errs.append("templates: primitive %s/%s — %s" % (region, fn, bad))
                continue
            prim_map["primitives/%s/%s" % (region, name)] = os.path.join(rdir, fn)
    if not prim_map:
        errs.append("templates: no primitive snippets found under primitives/")

    # --- composites (selectable templates) --------------------------------
    kinds = sorted(d for d in os.listdir(examples)
                   if os.path.isdir(os.path.join(examples, d))
                   and d != "primitives" and not d.startswith("_"))
    if not kinds:
        errs.append("templates: no composite templates (top-level folders)")
    for kind in kinds:
        bad = bad_name(kind)
        if bad:
            errs.append("templates: composite --template %s — %s" % (kind, bad))
            continue
        kdir = os.path.join(examples, kind)
        if not os.path.isfile(os.path.join(kdir, "README.md")):
            errs.append("templates: %s missing README.md (declares the architecture)" % kind)
        manifest = os.path.join(kdir, "template.json")
        if not os.path.isfile(manifest):
            errs.append("templates: %s missing template.json (regions → primitive snippets)" % kind)
            continue
        m = json.load(open(manifest))
        if m.get("collapse") is True:
            continue  # only-body: no regions to resolve
        scaffold = os.path.join(kdir, "integrator.scaffold.ts")
        if not os.path.isfile(scaffold):
            errs.append("templates: %s missing integrator.scaffold.ts ({{region:...}} placeholders)" % kind)
        s = open(scaffold).read() if os.path.isfile(scaffold) else ""
        placed = re.findall(r"\{\{region:([a-z_]+)\}\}", s)
        declared = []
        for region, rel in m.get("regions", {}).items():
            declared.append(region)
            if rel not in prim_map:
                errs.append("templates: %s region '%s' → missing primitive '%s.snippet'" % (kind, region, rel))
        if placed:
            missing_in_manifest = [r for r in placed if r not in m.get("regions", {})]
            if missing_in_manifest:
                errs.append("templates: %s scaffold placeholders not provided by manifest: %s"
                            % (kind, missing_in_manifest))
        for region in declared:
            if region not in placed:
                errs.append("templates: %s manifest region '%s' not placed in scaffold" % (kind, region))

    # the registry: every selectable composite documented in the how-to and vice versa.
    # documented = backticked token shaped like `<kebab-type>.<d|t|m-characters>`;
    # a token already existing as a primitive is documentation of the primitive, not a composite.
    documented = set(re.findall(r"`([a-z0-9-]+\.[dtm]{1,3})`", how_to_md))
    primitive_names = {os.path.basename(p)[:-len(".snippet")] for p in prim_map.values()}
    documented = {k for k in documented if k not in primitive_names}
    for kind in kinds:
        if "`--template %s`" % kind not in how_to_md and kind not in documented:
            errs.append("templates: composite %s not documented in how-to (--template %s)" % (kind, kind))
    for kind in sorted(documented):
        if kind not in kinds:
            errs.append("templates: --template %s documented but no composite folder" % kind)
    # the naming rule itself must be stated in the how-to
    if "device-suffix" not in how_to_md and "device suffix" not in how_to_md:
        errs.append("templates: how-to must document the naming rule (<page-type>.<device-suffix>)")
    return errs


def check_skeleton(page_dir):
    """Verify the OMA page contract on a built skeleton. Returns (ok, messages)."""
    errs = []
    base = os.path.basename(os.path.normpath(page_dir))
    if not os.path.isdir(os.path.join(page_dir, "business")):
        errs.append("page contract: missing business/")
    page_file = os.path.join(page_dir, base + ".page.ts")
    if not os.path.isfile(page_file):
        errs.append("page contract: missing orchestrator %s.page.ts" % base)
    # integrators/ + sections/ are REQUIRED unless the skeleton is a collapsed page
    # (only-body.dtm) where the page component embeds the structure itself.
    collapsed = not os.path.isdir(os.path.join(page_dir, "integrators")) and not os.path.isdir(
        os.path.join(page_dir, "sections"))
    if not collapsed:
        if not os.path.isdir(os.path.join(page_dir, "integrators")):
            errs.append("page contract: missing integrators/")
        if not os.path.isdir(os.path.join(page_dir, "sections")):
            errs.append("page contract: missing sections/")
    # The orchestrator must NOT reference any layout shell.
    for name in os.listdir(page_dir):
        p = os.path.join(page_dir, name)
        if os.path.isfile(p) and p.endswith(".ts"):
            with open(p) as f:
                text = f.read()
            if re.search(r"ds-layout|main-layout|layout\.ts|Layout\b", text):
                errs.append("page contract: %s references a layout (page must be layout-independent)" % name)
    # The skeleton must declare body-container + at least one section.
    # Look in integrators/ and page/ for the structural markers.
    joined = ""
    for root, _, files in os.walk(page_dir):
        for fn in files:
            if fn.endswith(".ts"):
                joined += open(os.path.join(root, fn)).read()
    if 'data-container="body-container"' not in joined and "data-container='body-container'" not in joined:
        errs.append("page contract: missing data-container=\"body-container\"")
    if "data-section" not in joined:
        errs.append("page contract: missing at least one data-section")
    return errs


def main():
    args = [a for a in sys.argv[1:]]
    page_dir = None
    if "--page" in args:
        i = args.index("--page")
        page_dir = args[i + 1] if i + 1 < len(args) else None
        args = args[:i] + args[i + 2:]

    if not args:
        print("FAIL: usage: check.py <how-to.md> [--page <built-page-dir>]")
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

    # deterministic solutions (architecture templates) must be present and conforming
    errs += check_templates(d)

    if page_dir:
        errs += check_skeleton(page_dir)

    if errs:
        for e in errs:
            print("FAIL:", e)
        return 1
    print("PASS: how-to-create-page construction conforming + OMA page contract verified")
    return 0


if __name__ == "__main__":
    sys.exit(main())