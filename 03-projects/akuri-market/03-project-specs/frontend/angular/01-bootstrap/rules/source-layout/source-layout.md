---
file: source-layout.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: SOURCE_LAYOUT
summary: The canonical folder layout of `akuri-front` is fixed and every artifact must be placed exactly
category: source-layout
scope: the source-layout specification
---

# Rule — source-layout (canonical folders)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The canonical folder layout of `akuri-front` is fixed and every artifact must be placed exactly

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

WRITE INFO: > File: 03-project-specs/frontend/angular/01-bootstrap/rules/source-layout/source-layout.md
> Level: L4 (per-technology) · Gate: structure-checker (placement audit) · Kind: rule (boundary)

The canonical folder layout of `akuri-front` is fixed and every artifact must be placed exactly
there. Angular CLI standalone workspaces nest source under `src/app/` — the canonical prefixes
are `src/app/` (with `@core/*`, `@modules/*`, `@shared/*` aliases resolving to them):

```
src/
  app/
    core/        # app-level singletons: config, i18n, http interceptor, auth/guard, api base URL
    modules/     # feature pages: one folder per functional page (lazy route)
    shared/
      api-sdk/   # the ONLY backend contact — orval-generated client (generated/ + orval.config.ts + index.ts)
      design/    # the design-system layer (zero product logic)
        tokens/         # one file per domain: brand/status/surfaces/typography/effects/layout/forms/components/data-viz/design-mode + index.css barrel
        theme.css       # Tailwind-4 @theme block mapping domain tokens to utilities
        system/         # runtime mechanisms — theme/viewport/ds-inspector services + themes model
        components/     # standalone OnPush design components (ds-* selectors) + index.ts
        layout/         # inside components/: ds-layout, ds-container, ds-row, ds-section, ds-subsection
        fonts/          # font-faces.css + assets/ + index.ts
        showcase/       # example pages gallery (the ONLY static-data surface) + showcase.routes.ts
        docs/           # client-side design directives (prompts) — documentation only, no code
      layouts/   # app shells consumed by the application layout (e.g. inventory-shell)
```

- Every source artifact MUST live in exactly one of these canonical folders. — MUST
- A feature/page lives under `src/app/modules/<name>/` — one folder per feature (no multi-feature
  folders, no loose files at `src/app/` beyond the CLI shell). — MUST
- The showcase lives INSIDE `shared/design/showcase/` (it is a design-surface, not a module). — MUST
- Empty architecture folders carry a `.gitkeep` so they survive git. — MUST
- Adjustments (add/move/rename) go through `how-to-adjust-layout`, never ad-hoc. — MUST
- The `tsconfig.json` aliases (`@core/*`, `@modules/*`, `@shared/*`) MUST match the real folders
  (`src/app/core/*`, `src/app/modules/*`, `src/app/shared/*`). — MUST

Adding/removing from the canonical layout is a methodology decision, not a per-page freedom.

— MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
