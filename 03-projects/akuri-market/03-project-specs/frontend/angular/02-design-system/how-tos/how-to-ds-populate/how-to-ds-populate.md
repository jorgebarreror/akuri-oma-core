---
file: how-to-ds-populate.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_DS_POPULATE
summary: Produce a working, token-driven design system the pages and showcase consume. It is the
---

# How-To — Populate Design System (engineering: tokens, fonts, components)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce a working, token-driven design system the pages and showcase consume. It is the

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

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/how-tos/how-to-ds-populate/how-to-ds-populate.md
> Constructs: the REAL design system under `<app-root>/shared/design/` (e.g.
> `src/app/shared/design/`) — actual design tokens (tokens/ + theme.css `@theme`), real font
> faces (fonts/), and real design-system components (components/). PHASE B ONLY (engineering):
> the skeleton exists from `how-to-ds-create`.
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: the ENGINEERING step of the design-system element. Runs after the skeleton.

## purpose
Produce a working, token-driven design system the pages and showcase consume. It is the 
concrete engineering of the design element (the skeleton only left placeholders).

Also populates the showcase example pages (`design/showcase/showcase-pages/`, from its skeleton of `how-to-create-showcase`).

## architecture (what to build — the engineering)
```
<app-root>/shared/design/        # app-root = e.g. src/app (canonical, source-layout)
  tokens/
    primitives/             # TIER 1 — fundamental vocabulary (color single source of truth)
      colors.css            # --ds-color-<categoría>-<uso>[-<tonalidad>] (brand/design/state/tooling) — anchors + scales
      gradients.css         # --ds-gradient-<from>-to-<to>
      typography.css        # --ds-font-* / --ds-text-* (families, sizes, weights)
      effects.css           # --ds-duration-* / --ds-ease-*
      shadows.css           # --ds-shadow-* + z-index
      spacing.css           # --ds-space-* / --ds-size-* / --ds-gap-* / --ds-container-*
    composites/             # TIER 2 — semantic implementations (reference primitives only)
      surfaces.css          # --ds-surface-* + borders + radii (contrast-paired -on-/-fg)
      status.css            # --ds-status-* (success, warning, danger, error, info, neutral)
      forms.css             # --ds-form-*
      components/           # per-component slot tokens, ONE FILE PER ELEMENT
        button.css / card.css / ...   # --ds-component-<element>-<slot>
        index.css                     # barrel
      data-viz.css          # --ds-viz-*
      design-mode.css       # --ds-designmode-* (FAB, inspector, overlays)
    index.css               # barrel: imports primitives/* then composites/*
  theme.css               # Tailwind-4 v4 @theme { } block mapping tokens to utilities
  fonts/
    font-faces.css        # real @font-face declarations
    assets/               # real font files (woff2)
    index.ts
  components/
    layout/               # outside-in primitives (built via how-to-ds-layout)
      ds-layout.ts / ds-container.ts / ds-row.ts / ds-section.ts / ds-subsection.ts
      index.ts
    <element>/            # one folder per real standalone OnPush component
    index.ts              # barrel exporting every component
```

## engineering (how it connects — at this level)
- Tokens are CSS-first, organized in TWO TIERS under `tokens/` (ds-tokens-domain-files):
  primitives define WHAT exists, composites define HOW the UI uses them; a primitive NEVER
  references a composite. Named by semantic role (ds-tokens-only, ds-tokens-domain-files).
  — MUST
- Colors have a single source of truth in `primitives/colors.css` (`--ds-color-<categoría>-<uso>`);
  a color literal NEVER appears outside it (gate `tools/check-colors.mjs`). — MUST
- Every surface/background token is contrast-paired with its foreground (`-on-`/`-fg`) in the
  same domain file; no light-on-light, no dark-on-dark. — MUST
- Component slot tokens live in `composites/components/<element>.css` — ONE FILE PER ELEMENT,
  never a monolithic `components.css`. — MUST
- Tokens are exposed to Tailwind-4 via a v4 `@theme { }` block in theme.css (Tailwind 4 reads CSS
  custom properties, no JS config). — MUST
- Components are standalone + OnPush, styled ONLY via design tokens + Tailwind utilities
  (design-system-consumption rule). — MUST
- Layout primitives build outside-in and carry no page logic (ds-layout-modular). — MUST
- `styles.css` imports `tokens/index.css` (single source of theming). — MUST
- No SCSS/SASS/LESS (styling-css-tailwind rule). — MUST
- The components are exported in `components/index.ts`; layout primitives in
  `components/layout/index.ts`. — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- The design-system SKELETON exists (`<app-root>/shared/design/tokens/index.css` +
  `components/index.ts` present). — MUST
- Tailwind-4 configured (postcss.config.js + `@import "tailwindcss"` in styles.css). — MUST
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell> [--component <kebab>]`.
   It replaces the domain token/theme/font placeholders with real content and adds the real
   component(s) + barrel exports (idempotent, non-destructive on real files).
2. Verify: real tokens/<domain>.css files + theme.css + fonts + component barrels present.
3. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies skeleton + tailwind, never guesses).
- `npm run build` RC=0.
- Behavior-gate (the showcase rendering the components) belongs to `how-to-create-showcase`.

## how it is invoked (orchestrator role)
This is the ENGINEERING step of the design-system element; invoked by
`orchestrate-create-design-system-element` (Phase B) or directly after the skeleton.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
