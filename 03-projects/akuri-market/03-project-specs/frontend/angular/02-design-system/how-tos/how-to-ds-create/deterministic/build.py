#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-ds-create — ARCHITECTURE ONLY.

Creates the akuri-front design-system SKELETON under src/shared/design/:
tokens/ in TWO TIERS (primitives/ + composites/) + index.css barrel, theme.css,
fonts/, and components/ (components/index.ts + the layout CATEGORY under
components/layout/ with the outside-in primitives: layout, container, row,
section, subsection). NO engineering: the real token values, font faces, layout
behavior and component implementations are added in the POPULATE phase
(how-to-ds-populate / how-to-ds-token / how-to-ds-layout / how-to-ds-component).

Wires tokens/index.css + theme.css into the global styles.css (wiring stub).

Idempotent, non-destructive. Pure-CSS + Tailwind-4 (no SCSS). Universal: 'ds-'
prefix only, no product names (ds-tokens-universal). Two-tier token layout with
layer rule: primitives NEVER reference composites (ds-tokens-domain-files).

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> --app-root <app-shell>

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, os, re, sys

PRIMITIVES = [
    ("colors.css", "/* --ds-color-<categoría>-<uso>[-<tonalidad>] : single source of truth for every color (brand/design/state/tooling) — anchors + 50..950 oklab scales */"),
    ("gradients.css", "/* --ds-gradient-<from>-to-<to> : color-to-color transitions (across / same-family tonalities); reference primitives colors only */"),
    ("typography.css", "/* --ds-font-* / --ds-text-* : families, sizes, weights, line-heights, letterspacing */"),
    ("effects.css", "/* --ds-duration-* / --ds-ease-* : motion — durations, easing */"),
    ("shadows.css", "/* --ds-shadow-* + z-index : elevation, brand-tinted shadows, depth */"),
    ("spacing.css", "/* --ds-space-* / --ds-size-* / --ds-gap-* / --ds-container-* : spacing, sizing, gutters, grid constants */"),
]

COMPOSITES = [
    ("surfaces.css", "/* --ds-surface-* : body, header, footer, aside, card, modal + borders + radii (composites reference primitives only) */"),
    ("status.css", "/* --ds-status-* : success, warning, danger, error, info, neutral */"),
    ("forms.css", "/* --ds-form-* : inputs, labels, focus states */"),
    ("data-viz.css", "/* --ds-viz-* : charts, plots (only if the project uses data-viz) */"),
    ("design-mode.css", "/* --ds-designmode-* : FAB, inspector, overlays — design-tooling, separate from product look & feel */"),
]

COMPONENT_TOKEN_FILES = [
    "button.css", "card.css", "input.css", "badge.css", "alert.css",
    "empty-state.css", "icon.css", "table.css", "modal.css", "toast.css", "kpi-card.css",
]

LAYOUT_PRIMS = ["ds-layout", "ds-container", "ds-row", "ds-section", "ds-subsection"]


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def ensure(path, content):
    if os.path.exists(path):
        return False
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(content)
    return True


def wire_imports(styles_css):
    """Prepend the design-system imports to styles.css (idempotent wiring stub)."""
    if not os.path.isfile(styles_css):
        return False, "styles.css missing at %s" % styles_css
    with open(styles_css) as f:
        content = f.read()
    markers = [
        "@import './shared/design/tokens/index.css';",
        "@import './shared/design/theme.css';",
    ]
    added = False
    for marker in markers:
        if marker not in content:
            content = marker + "\n" + content.lstrip("\n")
            added = True
    if not added:
        return False, None
    with open(styles_css, "w") as f:
        f.write(content)
    return True, None


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--app-root", required=True,
                help="relative path from the instance root to its app-shell where core/modules/shared and app.routes.ts live (e.g. 'src/app'); decided by the orchestrator, never defaulted")
    args = ap.parse_args()

    root = os.path.abspath(args.root)
    target = os.path.join(root, args.instance)
    app_root_path = os.path.join(target, args.app_root)
    src_root_path = os.path.join(target, os.path.dirname(args.app_root))

    if not os.path.isfile(os.path.join(target, "angular.json")):
        print("FAIL: workspace '%s' not bootstrapped (no angular.json)" % target)
        return 1
    if not valid_kebab(args.instance):
        print("FAIL: instance name '%s' is not kebab-case" % args.instance)
        return 1

    ds = os.path.join(app_root_path, "shared", "design")
    made = []

    # TIER 1 — primitives
    for name, comment in PRIMITIVES:
        rel = "tokens/primitives/%s" % name
        if ensure(os.path.join(ds, rel), ":root {\n  %s\n}\n" % comment):
            made.append(rel)

    # TIER 2 — composites (flat files)
    for name, comment in COMPOSITES:
        rel = "tokens/composites/%s" % name
        if ensure(os.path.join(ds, rel), ":root {\n  %s\n}\n" % comment):
            made.append(rel)

    # TIER 2 — component token slots, ONE FILE PER ELEMENT
    comp_index_lines = []
    for name in COMPONENT_TOKEN_FILES:
        rel = "tokens/composites/components/%s" % name
        slot = name.removesuffix(".css")
        content = ":root {\n  /* --ds-component-%s-* : %s token slots */\n}\n" % (slot, slot)
        if ensure(os.path.join(ds, rel), content):
            made.append(rel)
        comp_index_lines.append("@import './%s.css';" % slot)
    comp_index_css = "/* component token slots — ONE FILE PER ELEMENT (ds-tokens-domain-files) */\n" + \
        "\n".join("@import './%s.css';" % n.removesuffix(".css") for n in COMPONENT_TOKEN_FILES) + "\n"
    if ensure(os.path.join(ds, "tokens", "composites", "components", "index.css"), comp_index_css):
        made.append("tokens/composites/components/index.css")

    tokens_index = (
        "/* tokens barrel — TWO TIERS (ds-tokens-domain-files).\n"
        "   1) PRIMITIVES — what EXISTS (fundamental vocabulary; reference self/colors.css only).\n"
        "   2) COMPOSITES — how the UI uses the primitives (reference primitives down only).\n"
        "   Layer rule: a primitive NEVER references a composite. */\n"
    )
    tokens_index += "\n".join("@import './primitives/%s';" % n for n, _ in PRIMITIVES) + "\n\n"
    tokens_index += "\n".join("@import './composites/%s';" % n for n, _ in COMPOSITES) + "\n"
    tokens_index += "@import './composites/components/index.css';\n"
    if ensure(os.path.join(ds, "tokens", "index.css"), tokens_index):
        made.append("tokens/index.css")

    if ensure(os.path.join(ds, "theme.css"),
              "/* Tailwind-4 CSS-first theme — placeholder.\n   POPULATE: map the token tiers into a v4 @theme { } block. */\n@import './tokens/index.css';\n"):
        made.append("theme.css")

    if ensure(os.path.join(ds, "fonts", "font-faces.css"),
              "/* font-face declarations — placeholder.\n   POPULATE: declare the real font families + assets under ./assets/ */\n"):
        made.append("fonts/font-faces.css")
    if ensure(os.path.join(ds, "fonts", "assets", ".gitkeep"), ""):
        made.append("fonts/assets/.gitkeep")

    # NOTE: fonts/index.ts is NOT created in the skeleton — a TS barrel exporting
    # font-faces.css breaks compilation (TS cannot resolve the .css module). The
    # fonts barrel lands in the POPULATE phase with real font assets/font-loader.

    # layout category lives INSIDE components: components/layout/
    layout_dir = os.path.join(ds, "components", "layout")
    for prim in LAYOUT_PRIMS:
        rel = "components/layout/%s.ts" % prim
        if ensure(os.path.join(ds, rel),
                  "// %s — outside-in layout primitive (ds-layout-modular). POPULATE: implement.\n"
                  "import { Component, ChangeDetectionStrategy } from '@angular/core';\n\n"
                  "@Component({\n"
                  "  selector: '%s',\n"
                  "  standalone: true,\n"
                  "  template: `<ng-content/>`,\n"
                  "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
                  "})\n"
                  "export class Ds%sComponent {}\n" % (prim, prim, "".join(p.capitalize() for p in prim.split("-")))):
            made.append(rel)
    if ensure(os.path.join(layout_dir, "index.ts"),
              "export * from './ds-layout';\nexport * from './ds-container';\nexport * from './ds-row';\nexport * from './ds-section';\nexport * from './ds-subsection';\n"):
        made.append("components/layout/index.ts")

    if ensure(os.path.join(ds, "components", "index.ts"),
              "/* design-system components barrel — one entry per CATEGORY.\n"
              "   Categories: layout/ (outside-in primitives).\n"
              "   Components are standalone + OnPush and use ONLY design tokens + Tailwind. */\n"
              "export * from './layout';\n"):
        made.append("components/index.ts")

    changed, err = wire_imports(os.path.join(src_root_path, "styles.css"))
    if err:
        print("FAIL:", err)
        return 1
    if changed:
        made.append("styles.css: imported tokens/index.css + theme.css (stub)")

    if made:
        for m in made:
            print("made:", m)
    else:
        print("PASS: design-system skeleton already conformant, nothing to do")
    return 0


if __name__ == "__main__":
    sys.exit(main())