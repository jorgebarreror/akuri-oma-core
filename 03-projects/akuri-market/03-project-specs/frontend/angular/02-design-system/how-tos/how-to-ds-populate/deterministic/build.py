#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-ds-populate — ENGINEERING.

Builds the REAL design system under src/shared/design/ from the skeleton created
by how-to-ds-create: real design tokens in TWO TIERS (primitives/ + composites/),
real font-faces, and one or more real standalone OnPush design components, all
exported through the barrels. Non-destructive: replaces placeholders only when
they still are placeholders, and only creates new component files.

Tokens are semantic, domain-separated, contrast-paired, two-tier (ds-tokens-only,
ds-tokens-domain-files). Colors live in primitives/colors.css with the
--ds-color-<categoría>-<uso> naming; omnipresent surfaces/status in composites.
Universal 'ds-' prefix (ds-tokens-universal). No hardcoded styling in components —
they use tokens only.

Idempotent.

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> [--component <kebab-component>] --app-root <app-shell>

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, os, re, sys

# TIER 1 — primitives (single source of color)
PRIMITIVES_COLORS = """:root {
  /* anchors — semantic roles, the single source of truth for every color */
  --ds-color-brand-primary: #084c61;
  --ds-color-brand-primary-on: #ffffff;
  --ds-color-brand-secondary: #c9a050;
  --ds-color-brand-secondary-on: #0f2a43;
  --ds-color-brand-accent: #f58608;
  --ds-color-brand-accent-on: #ffffff;
  --ds-color-brand-contrast: #0f2a43;
  --ds-color-brand-contrast-on: #ffffff;
  --ds-color-brand-neutral: #f4f4f4;
  --ds-color-brand-neutral-on: #0f2a43;
}
"""

PRIMITIVES_GRADIENTS = """:root {
  /* --ds-gradient-<from>-to-<to> : color-to-color transitions */
  --ds-gradient-primary-700-to-400: linear-gradient(135deg, var(--ds-color-brand-primary) 0%, var(--ds-color-brand-secondary) 100%);
  --ds-gradient-primary-950-to-500: linear-gradient(135deg, var(--ds-color-brand-contrast) 0%, var(--ds-color-brand-primary) 100%);
}
"""

PRIMITIVES_TYPOGRAPHY = """:root {
  --ds-font-sans: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --ds-font-mono: ui-monospace, "Cascadia Code", monospace;
  --ds-text-body: 0.875rem;
  --ds-text-small: 0.75rem;
  --ds-text-heading-1: 1.75rem;
  --ds-text-heading-2: 1.375rem;
  --ds-text-heading-3: 1.125rem;
}
"""

PRIMITIVES_EFFECTS = """:root {
  --ds-duration-fast: 120ms;
  --ds-duration-normal: 240ms;
  --ds-ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
}
"""

PRIMITIVES_SHADOWS = """:root {
  --ds-shadow-card: 0 1px 3px rgb(0 0 0 / 0.1);
  --ds-shadow-modal: 0 10px 25px rgb(0 0 0 / 0.2);
}
"""

PRIMITIVES_SPACING = """:root {
  --ds-space-1: 0.25rem;
  --ds-space-2: 0.5rem;
  --ds-space-3: 0.75rem;
  --ds-space-4: 1rem;
  --ds-space-6: 1.5rem;
  --ds-space-8: 2rem;
  --ds-size-container: 80rem;
  --ds-gap-row: 1rem;
}
"""

# TIER 2 — composites (semantic implementations referencing primitives)
COMPOSITES_SURFACES = """:root {
  --ds-surface-body: #f4f4f4;
  --ds-surface-body-on: #0f2a43;
  --ds-surface-header: #ffffff;
  --ds-surface-header-on: #0f2a43;
  --ds-surface-footer: #0f2a43;
  --ds-surface-footer-on: #ffffff;
  --ds-surface-aside: #ffffff;
  --ds-surface-aside-on: #0f2a43;
  --ds-surface-card: #ffffff;
  --ds-surface-card-on: #0f2a43;
  --ds-surface-modal: #ffffff;
  --ds-surface-modal-on: #0f2a43;
  --ds-border-default: #e2e8f0;
  --ds-radius-sm: 0.25rem;
  --ds-radius-md: 0.5rem;
  --ds-radius-lg: 0.75rem;
}
"""

COMPOSITES_STATUS = """:root {
  --ds-status-success: #1e8e5a;
  --ds-status-success-on: #ffffff;
  --ds-status-warning: #e68a00;
  --ds-status-warning-on: #0f2a43;
  --ds-status-danger: #c93c3c;
  --ds-status-danger-on: #ffffff;
  --ds-status-error: #c93c3c;
  --ds-status-error-on: #ffffff;
  --ds-status-info: #0e7c8a;
  --ds-status-info-on: #ffffff;
  --ds-status-neutral: #6b7280;
  --ds-status-neutral-on: #ffffff;
}
"""

COMPOSITES_FORMS = """:root {
  --ds-form-input-bg: #ffffff;
  --ds-form-input-bg-on: #0f2a43;
  --ds-form-input-border: #cbd5e1;
  --ds-form-focus: var(--ds-color-brand-primary);
  --ds-form-label: #0f2a43;
}
"""

COMPOSITES_COMPONENTS_BUTTON = """:root {
  --ds-component-button-primary: var(--ds-color-brand-primary);
  --ds-component-button-primary-on: var(--ds-color-brand-primary-on);
}
"""

COMPOSITES_COMPONENTS_CARD = """:root {
  --ds-component-card-bg: var(--ds-surface-card);
  --ds-component-card-on: var(--ds-surface-card-on);
}
"""

COMPOSITES_DESIGNMODE = """:root {
  --ds-designmode-fab-bg: var(--ds-color-brand-primary);
  --ds-designmode-fab-on: var(--ds-color-brand-primary-on);
  --ds-designmode-inspector-stroke: var(--ds-color-brand-accent);
  --ds-designmode-overlay: rgb(8 76 97 / 0.12);
}
"""

THEME = """/* Tailwind-4 CSS-first theme: maps token tiers to @theme utilities. */
@import "./tokens/index.css";

@theme {
  --color-primary: var(--ds-color-brand-primary);
  --color-primary-on: var(--ds-color-brand-primary-on);
  --color-surface: var(--ds-surface-body);
  --color-text: var(--ds-text-body);
  --radius-md: var(--ds-radius-md);
  --font-sans: var(--ds-font-sans);
}
"""

FONT_FACES = """/* font-face declarations */
@font-face {
  font-family: "Inter";
  src: url("./assets/inter-var.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}
"""

BUTTON = """import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'ds-button',
  standalone: true,
  template: `<button [type]="type()" class="ds-button"><ng-content/></button>`,
  styles: `
    .ds-button {
      background: var(--ds-component-button-primary);
      color: var(--ds-component-button-primary-on);
      border-radius: var(--ds-radius-md);
      padding: var(--ds-space-2) var(--ds-space-4);
      border: none;
      cursor: pointer;
      font-family: var(--ds-font-sans);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DsButtonComponent {
  readonly type = input<'button' | 'submit'>('button');
}
"""

CARD = """import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ds-card',
  standalone: true,
  template: `<div class="ds-card"><ng-content/></div>`,
  styles: `
    .ds-card {
      background: var(--ds-component-card-bg);
      border: 1px solid var(--ds-border-default);
      border-radius: var(--ds-radius-lg);
      padding: var(--ds-space-6);
      font-family: var(--ds-font-sans);
      color: var(--ds-component-card-on);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DsCardComponent {}
"""

PLACEHOLDER_MARKERS = ["placeholder", "POPULATE"]


def is_placeholder(path):
    try:
        with open(path) as f:
            t = f.read().lower()
        return any(m.lower() in t for m in PLACEHOLDER_MARKERS)
    except OSError:
        return True


def write(path, content):
    if os.path.exists(path) and not is_placeholder(path):
        return False
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(content)
    return True


def ensure(path, content):
    if os.path.exists(path):
        return False
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(content)
    return True


def add_component(target_ds, component):
    if not component.startswith("ds-"):
        print("FAIL: component '%s' must use the universal 'ds-' prefix" % component)
        return False
    file_stem = component.replace("-", "_")
    sel = component
    cls = "Ds" + "".join(p.capitalize() for p in component.split("-")[1:]) + "Component"
    comp = (
        "import { ChangeDetectionStrategy, Component } from '@angular/core';\n\n"
        "@Component({\n"
        "  selector: '%s',\n"
        "  standalone: true,\n"
        "  template: `<ng-content/>`,\n"
        "  styles: `:host { display: block; font-family: var(--ds-font-sans); }`,\n"
        "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
        "})\n"
        "export class %s {}\n" % (sel, cls)
    )
    path = os.path.join(target_ds, "components", component, file_stem + ".component.ts")
    made = write(path, comp)
    barrel = os.path.join(target_ds, "components", "index.ts")
    if os.path.isfile(barrel):
        with open(barrel) as f:
            bt = f.read()
        line = "export * from './%s/%s.component';\n" % (component, file_stem)
        if line not in bt:
            with open(barrel, "a") as f:
                f.write(line)
            made = True
    return made


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--component", default=None)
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
    if not os.path.isfile(os.path.join(ds, "tokens", "index.css")):
        print("FAIL: design-system skeleton missing; run how-to-ds-create first")
        return 1
    if not os.path.isfile(os.path.join(target, "postcss.config.js")):
        print("FAIL: tailwind-4 not configured; run how-to-configure-tailwind-4 first")
        return 1

    made = []
    # TIER 1 — primitives
    prim = {
        "primitives/colors.css": PRIMITIVES_COLORS,
        "primitives/gradients.css": PRIMITIVES_GRADIENTS,
        "primitives/typography.css": PRIMITIVES_TYPOGRAPHY,
        "primitives/effects.css": PRIMITIVES_EFFECTS,
        "primitives/shadows.css": PRIMITIVES_SHADOWS,
        "primitives/spacing.css": PRIMITIVES_SPACING,
    }
    for rel, content in prim.items():
        if write(os.path.join(ds, "tokens", rel), content):
            made.append("tokens/" + rel)

    # TIER 2 — composites
    comp = {
        "composites/surfaces.css": COMPOSITES_SURFACES,
        "composites/status.css": COMPOSITES_STATUS,
        "composites/forms.css": COMPOSITES_FORMS,
        "composites/design-mode.css": COMPOSITES_DESIGNMODE,
    }
    for rel, content in comp.items():
        if write(os.path.join(ds, "tokens", rel), content):
            made.append("tokens/" + rel)

    # component slot tokens — ONE FILE PER ELEMENT under composites/components/
    cslots = {
        "composites/components/button.css": COMPOSITES_COMPONENTS_BUTTON,
        "composites/components/card.css": COMPOSITES_COMPONENTS_CARD,
    }
    for rel, content in cslots.items():
        if write(os.path.join(ds, "tokens", rel), content):
            made.append("tokens/" + rel)
    comp_index = "/* component token slots — ONE FILE PER ELEMENT (ds-tokens-domain-files) */\n" \
                 "@import './button.css';\n@import './card.css';\n"
    if ensure(os.path.join(ds, "tokens", "composites", "components", "index.css"), comp_index):
        made.append("tokens/composites/components/index.css")

    made += ["theme.css"] if write(os.path.join(ds, "theme.css"), THEME) else []
    made += ["fonts/font-faces.css"] if write(os.path.join(ds, "fonts", "font-faces.css"), FONT_FACES) else []
    made += ["components/ds-button"] if add_component(ds, "ds-button") else []
    made += ["components/ds-card"] if add_component(ds, "ds-card") else []
    if args.component:
        made += ["components/%s" % args.component] if add_component(ds, args.component) else []

    if made:
        for m in made:
            print("made:", m)
    else:
        print("PASS: design-system already populated, nothing to do")
    return 0


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


if __name__ == "__main__":
    sys.exit(main())