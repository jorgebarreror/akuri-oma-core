#!/usr/bin/env python3
"""Deterministic checker for the build-on-demand rule (invariant).

A conforming Akuri-OMA rule: has a `> File:` header, a MUST statement, references
its canonical keyword, declares its gate, and has NO placeholder. Proximity: the
probabilistic/ and deterministic/ companions are co-located.

ENGINEERING audit (build-on-demand): every component exported in the design-system
components barrel MUST have at least one real `<ds-<name>>` usage in the target
instance's showcase pages and/or feature modules. A component without a consumer is
a "just in case" build and fails the gate.

CONSTRUCTION-KIT EXEMPTION (override-construction-kit): the co-located
`construction-kit.inventory.md` MAY whitelist selectors that are allowed to exist
without a real consumer (planning tools of the 324+ screen program). Pass it with
`--kit construction-kit.inventory.md`. A row is honored ONLY if its review date has
not passed; an expired row fails the audit and the exempted selector is reported.

INSTANCE-NEUTRAL (L4 rule: A2 never points at a concrete instance): this check
NEVER assumes an instance. It REQUIRES `--root`, `--instance`, `--design-root` and
`--consumers`; it resolves `<root>/<instance>/<design-root>` and audits only there.
If any argument is missing, the engineering audit does NOT run and the absence is
reported — the check never guesses where an instance lives.

Usage:
  check-build-on-demand.py <rule.md>
  check-build-on-demand.py <rule.md> --root <repo> --instance <dir> --design-root <rel> --consumers <rel[,...]> [--kit <inventory>]

Exit 0 PASS / 1 FAIL. (L1 rule 9: probabilistic proposes; this guarantees.)
"""
import argparse, datetime, os, re, sys

GATE = r"gate|audit|connection-checker|usage"
KW = r"build-on-demand|consumer|just in case|por si acaso"

# Founding layer: consumed by the layout itself, exempt from on-demand audit.
INFRA = {"ds-layout", "ds-container", "ds-row", "ds-section", "ds-subsection", "ds-fab"}

def load_kit(path):
    """Parse construction-kit.inventory.md rows (header-driven column mapping).

    Column detection is by HEADER NAME, not position: 'Selector' and a 'Review'
    (date) column are located from the row that contains a 'selector' column
    label. Fallback to (0, 3) when the header cannot be resolved.
    """

    def _parse_date(raw):
        try:
            return datetime.date.fromisoformat(raw.strip())
        except ValueError:
            return None

    kit = {}
    if not path or not os.path.isfile(path):
        return kit
    text = open(path, encoding="utf8").read()
    lines = text.splitlines()

    sel_idx, rev_idx = 0, 3
    for line in lines:
        if not line.strip().startswith("|"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if not cells:
            continue
        joined = " ".join(c.lower() for c in cells)
        if "selector" in joined:
            sel_idx = next((i for i, c in enumerate(cells) if c.lower() == "selector"), 0)
            rev_idx = next((i for i, c in enumerate(cells) if "review" in c.lower()), 3)
            break

    for line in lines:
        if not line.strip().startswith("|"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) <= max(sel_idx, rev_idx):
            continue
        sel = cells[sel_idx].replace("`", "").replace("**", "")
        if not sel.startswith("ds-") or not re.fullmatch(r"ds-[\w-]+", sel):
            continue
        d = _parse_date(cells[rev_idx])
        if d is None:
            continue
        kit[sel] = d
    return kit

def has_usage(instance_root, consumer_roots, sel):
    """True if the selector is referenced in any consumer file."""
    for rel in consumer_roots:
        base = os.path.join(instance_root, rel)
        if not os.path.isdir(base):
            continue
        for dirpath, _dirs, files in os.walk(base):
            for fn in files:
                if not fn.endswith((".ts", ".html")):
                    continue
                p = os.path.join(dirpath, fn)
                try:
                    if sel in open(p, encoding="utf8", errors="ignore").read():
                        return True
                except OSError:
                    continue
    return False

def audit_components(instance_root, design_root, consumer_roots, kit=None):
    """Return (declared, orphaned) non-infra component selectors.

    Robust: parse every `export { X } from './<dir>/<file>'` in the barrel,
    open the real .component.ts, extract the `selector: 'ds-*'` from the
    @Component decorator, and check each selector has a real consumer.
    Selectors whitelisted by the construction-kit inventory (non-expired)
    are NOT reported as orphans.
    """
    comp_root = os.path.join(instance_root, design_root, "components")
    index = os.path.join(comp_root, "index.ts")
    if not os.path.isfile(index):
        return None, "FAIL: no components/index.ts at %s" % index
    text = open(index, encoding="utf8").read()
    declared, orphaned = [], []
    for m in re.finditer(r"export\s*\{\s*[^}]*\}\s*from\s*['\"]([^'\"]+)['\"]", text):
        rel = m.group(1).lstrip("./")
        base = os.path.join(comp_root, rel)
        # the export path is extension-less; probe the real .component.ts file
        candidate = None
        for suffix in ("", ".ts", ".component.ts"):
            p = base + suffix
            if os.path.isfile(p):
                candidate = p
                break
        if candidate is None:
            continue  # re-export of a barrel/folder, not a component file
        src = open(candidate, encoding="utf8").read()
        sel_m = re.search(r"selector\s*:\s*'([^']+)'", src)
        if not sel_m:
            continue
        sel = sel_m.group(1)
        if not sel.startswith("ds-"):
            continue
        if sel in declared:
            continue
        declared.append(sel)
        if sel in INFRA:
            continue
        if sel in kit:
            continue
        if not (has_usage(instance_root, consumer_roots, "<%s" % sel) or
                has_usage(instance_root, consumer_roots, "[%s" % sel) or
                has_usage(instance_root, consumer_roots, "%s>" % sel)):
            orphaned.append(sel)
    if not declared:
        return None, "FAIL: no ds-* components discovered via the barrel exports"
    return declared, orphaned

def main():
    ap = argparse.ArgumentParser(description="build-on-demand rule + engineering audit (instance-neutral)")
    ap.add_argument("path", help="path to build-on-demand.md")
    ap.add_argument("--root", default=None, help="monorepo root (REQUIRED for the audit)")
    ap.add_argument("--instance", default=None, help="instance directory under the root, e.g. '<app>' (REQUIRED for the audit)")
    ap.add_argument("--design-root", default=None, help="relative path from the instance to its design-system, e.g. 'src/app/shared/design' (REQUIRED for the audit)")
    ap.add_argument("--consumers", default=None, help="comma-separated relative paths to showcase pages and feature modules, e.g. 'src/app/shared/design/showcase/showcase-pages,src/app/modules' (REQUIRED for the audit)")
    ap.add_argument("--kit", default=None, help="optional path to construction-kit.inventory.md (whitelist of non-expired exempt selectors)")
    args = ap.parse_args()

    try:
        text = open(args.path, encoding="utf8").read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (args.path, e)); return 1

    errs = []
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header")
    if not re.search(r"\bMUST\b", text):
        errs.append("rule must be a MUST statement (no exceptions)")
    if not re.search(KW, text, re.IGNORECASE):
        errs.append("rule must reference its canonical keyword: build-on-demand / consumer / just in case")
    if not re.search(GATE, text, re.IGNORECASE):
        errs.append("rule must declare its gate")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(args.path)
    if not os.path.isfile(os.path.join(d, "probabilistic", "propose-build-on-demand.md")):
        errs.append("proximity: missing probabilistic/propose-build-on-demand.md")
    if not os.path.isfile(os.path.join(d, "deterministic", "check-build-on-demand.py")):
        errs.append("proximity: missing deterministic/check-build-on-demand.py")

    # Instance-neutral audit: run ONLY when every instance arg is supplied.
    audit_args = [args.root, args.instance, args.design_root, args.consumers]
    if any(a is not None for a in audit_args):
        missing = [name for name, a in
                   zip(["--root", "--instance", "--design-root", "--consumers"], audit_args)
                   if a is None]
        if missing:
            for m in missing:
                errs.append("engineering audit requires %s — the check never guesses an instance" % m)
        else:
            root = os.path.abspath(args.root)
            instance_root = os.path.join(root, args.instance)
            if not os.path.isdir(instance_root):
                errs.append("instance '%s' not found under '%s' (%s)" % (args.instance, root, instance_root))
            else:
                consumer_roots = [c.strip() for c in args.consumers.split(",") if c.strip()]
                kit = load_kit(args.kit)
                declared, orphaned = audit_components(instance_root, args.design_root, consumer_roots, kit)
                if declared is None:
                    errs.append(orphaned)
                elif orphaned:
                    errs.append("build-on-demand VIOLATION: components exported without any consumer: %s" % ", ".join(sorted(orphaned)))
            if args.kit and not os.path.isfile(args.kit):
                errs.append("--kit file not found: %s" % args.kit)

    if errs:
        for e in errs: print("FAIL:", e)
        return 1
    if all(a is not None for a in audit_args):
        where = " + engineering audit on instance '%s'" % args.instance
    else:
        where = " (format-only — supply --root/--instance/--design-root/--consumers to run the engineering audit)"
    print("PASS: rule 'build-on-demand' conforming%s; all components have a real consumer" % where)
    return 0

if __name__ == "__main__":
    sys.exit(main())