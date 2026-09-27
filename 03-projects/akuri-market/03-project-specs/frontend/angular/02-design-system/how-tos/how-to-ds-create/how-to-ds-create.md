---
file: how-to-ds-create.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_DS_CREATE
summary: Produce a coherent, UNIVERSAL, token-driven design system the pages and the showcase can
---

# How-To — Create Design System (universal, token-driven, outside-in)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce a coherent, UNIVERSAL, token-driven design system the pages and the showcase can

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/how-tos/how-to-ds-create/how-to-ds-create.md
> Constructs: `<app-root>/shared/design/` (e.g. `src/app/shared/design/`) — the UNIVERSAL design
> system of akuri-front: **tokens** (two tiers: `primitives/` — colors, gradients, typography,
> effects, shadows, spacing — and `composites/` — surfaces, status, forms, components, data-viz,
> design-mode), **layout** (outside-in primitives: layout, container header/body/footer/aside,
> row, section, subsection, in `components/layout/`), **fonts** (font-face + font assets) and
> **components** (reusable standalone design-system components). Pages and the showcase consume
> these.
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: STEP 5 of `orchestrate-create-angular-instance` (after tailwind, before showcase).

## purpose
Produce a coherent, UNIVERSAL, token-driven design system the pages and the showcase can
consume — built on plain CSS + Tailwind-4 utilities, with tokens organized by domain in two
tiers and a layout that builds outside-in. Design tokens drive theming; components are
standalone Angular components (OnPush). The system is parametrizable and exportable
(ds-tokens-universal).

## architecture (what to build)
```
<app-root>/shared/design/          # app-root = e.g. src/app  (canonical, source-layout)
  tokens/
    primitives/                 # TIER 1 — fundamental vocabulary (color single source of truth)
      colors.css                # --ds-color-<categoría>-<uso>[-<tonalidad>] (brand/design/state/tooling)
      gradients.css             # --ds-gradient-<from>-to-<to> (color-to-color transitions)
      typography.css            # --ds-font-* / --ds-text-* : families, sizes, weights, line-heights
      effects.css               # --ds-duration-* / --ds-ease-* : motion
      shadows.css               # --ds-shadow-* + z-index : elevation, brand-tinted shadows
      spacing.css               # --ds-space-* / --ds-size-* / --ds-gap-* / --ds-container-*
    composites/                 # TIER 2 — semantic implementations (reference primitives only)
      surfaces.css              # --ds-surface-* : body, header, footer, aside, card, modal + borders + radii
      status.css                # --ds-status-* : success, warning, danger, error, info, neutral
      forms.css                 # --ds-form-* : inputs, labels, focus states
      components/               # per-component slot tokens, ONE FILE PER ELEMENT
        button.css / card.css / input.css ...   # --ds-component-<element>-<slot>
        index.css                                # barrel of component token files
      data-viz.css              # --ds-viz-* : charts, plots (only if the project uses data-viz)
      design-mode.css           # --ds-designmode-* : FAB, inspector, overlays — design-tooling, separate
    index.css                   # barrel: @import primitives/* then composites/* (layer rule)
  theme.css                     # Tailwind-4 v4 @theme { } block mapping tokens to utilities
  fonts/
    font-faces.css              # @font-face declarations
    <assets>/                   # font files (woff2)  [created with .gitkeep]
    index.ts
  components/
    layout/                     # the layout CATEGORY (outside-in primitives)
      ds-layout.ts              # the page-level primitive (defines the outside-in canvas)
      ds-container.ts           # container primitive: header / body / footer / aside (parametrizable)
      ds-row.ts                 # row primitive
      ds-section.ts             # section primitive (renders content + optional subsections)
      ds-subsection.ts          # subsection primitive (optional leaf group)
      index.ts
    <element>/                  # one folder per reusable design-system component
      ds-<element>/<element>.component.ts   # standalone + OnPush, uses tokens
    index.ts                    # barrel re-exporting layout/ + every component
```
Each empty leaf folder carries a `.gitkeep`.

## engineering (how it connects — at this level)
- Tokens are CSS-first, organized in TWO TIERS under `tokens/` (ds-tokens-domain-files):
  primitives define WHAT exists, composites define HOW the UI uses them; a primitive NEVER
  references a composite. Named by semantic role (ds-tokens-only): `--ds-color-brand-primary`,
  `--ds-surface-body`, `--ds-text-heading` — NEVER by literal color. Domains are NEVER mixed.
  — MUST
- Colors have a single source of truth in `primitives/colors.css`; a color literal NEVER appears
  outside it (gate `tools/check-colors.mjs`). — MUST
- Every surface/background token is contrast-paired with its foreground (`-on-` / `-fg`)
  counterpart (ds-tokens-domain-files contrast pairing). — MUST
- Tokens are exposed to Tailwind-4 through `theme.css` with a v4 `@theme { }` block — Tailwind 4
  reads CSS custom properties, no JS config needed. — MUST
- The design system is UNIVERSAL: `ds-` prefix only, NO product names (`oma-`, product name),
  NO hardcoded brand values; brand is injected via the `brand` color category in
  `primitives/colors.css` (ds-tokens-universal). — MUST
- Layout lives INSIDE components as the `layout/` category: outside-in layout → page → container
  (header/body/footer/aside) → row → section → subsection (optional). Primitives are
  parametrizable and carry NO page logic (ds-layout-modular). — MUST
- Components are standalone (`standalone: true`), `ChangeDetectionStrategy.OnPush`, and style
  ONLY via design tokens + Tailwind utilities (design-system-consumption rule). — MUST
- `styles.css` (global) imports `tokens/index.css` + `theme.css` (single source of theming).
  — MUST
- No SCSS/SASS/LESS anywhere in the design system (styling-css-tailwind rule). — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- A bootstrapped + laid-out workspace exists (`src/shared/design/` present). — MUST
- Tailwind-4 is configured (postcss.config.js + `@import "tailwindcss"` in styles.css). — MUST
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell>`.
   It creates the folders + `.gitkeep`, the two-tier token files + `theme.css` + layout primitives
   (under `components/layout/`) + component barrel (idempotent, non-destructive), and wires
   `tokens/index.css` + `theme.css` into `styles.css`.
2. Verify: `tokens/primitives/*.css` + `tokens/composites/*.css` + `tokens/index.css` +
   `theme.css` + `components/layout/` + `fonts/` + `components/index.ts` present.
3. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies root/instance, never guesses).
- `npm run build` RC=0.
- Behavior-gate (the showcase rendering) is NOT this how-to; it belongs to how-to-create-showcase.

## how it is invoked (orchestrator role)
This is the "create design system" STEP of `orchestrate-create-angular-instance`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
