---
file: how-to-layout-angular-instance.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_LAYOUT_ANGULAR_INSTANCE
summary: Produce the canonical, methodology-fixed folder layout so every future artifact (design-system,
---

# How-To — Layout Angular Instance (core / modules / shared)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce the canonical, methodology-fixed folder layout so every future artifact (design-system,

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

WRITE INFO: > File: 03-project-specs/frontend/angular/01-bootstrap/how-tos/how-to-layout-angular-instance/how-to-layout-angular-instance.md
> Constructs: the canonical folder layout of `akuri-front` — `src/app/core`, `src/app/modules`,
> `src/app/shared` (with `api-sdk` and `design` placeholders), plus tsconfig path aliases
> `@core/*`, `@modules/*`, `@shared/*`, and the app-routes wiring.
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`) that creates the layout the same way every time.
> Lifecycle: STEP 3 of `orchestrate-create-angular-instance`, right after `ng new`.

## purpose
Produce the canonical, methodology-fixed folder layout so every future artifact (design-system,
api-sdk, page) has a deterministic home. Empty architecture folders carry `.gitkeep` so they
survive git. Angular CLI standalone workspaces nest source under `src/app/`, so the canonical
prefix is `src/app/`.

## architecture (what to build — the layout)
```
src/
  app/
    core/                 # app-level singletons: config, http interceptor, auth/guard, api base URL
    modules/              # feature pages: one folder per functional page (uses api-sdk + design-system)
    shared/
      api-sdk/            # the ONLY backend contact — orval-generated typed client (placeholder here)
      design/
        tokens/           # one file per domain (brand/status/surfaces/typography/effects/layout/forms/components/data-viz/design-mode) + index.css barrel
        theme.css         # Tailwind-4 @theme block mapping domain tokens to utilities
        system/           # runtime mechanisms (theme/viewport/ds-inspector services + themes model)
        components/       # reusable design-system components (ds-*) + layout/ primitives
        fonts/            # font-face declarations / font assets
        showcase/         # example pages gallery (created by how-to-create-showcase)
        docs/             # client-side design directives (documentation only)
      layouts/            # app shells consumed by the application layout
```
Each empty leaf folder gets a `.gitkeep`.

## engineering (how it connects — at this level)
- `tsconfig.json` gains path aliases: `@core/*` → `src/app/core/*`, `@modules/*` →
  `src/app/modules/*`, `@shared/*` → `src/app/shared/*` (idempotent merge, never duplicated). — MUST
- The root route (`app.routes.ts`) stays untouched here; pages/shccases wire their own routes
  later (how-to-create-page / how-to-create-showcase). — MUST
- Nothing beyond layout is created by this how-to (source-layout rule: only folders + aliases). — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- A bootstrapped workspace exists: `<root>/akuri-front/angular.json` + `src/main.ts` present. — MUST
- `--root` (monorepo) and `--instance` (default `akuri-front`) are known and valid. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name>`.
   It creates the folders + `.gitkeep`, merges the tsconfig paths (idempotent, non-destructive).
2. Verify the result against the layout above (core/modules/shared present, aliases in tsconfig).
3. `npm run build` (RC=0) — the workspace still compiles after the layout.

## gate (engineering gate)
- The deterministic builder exits 0 (verifies root/instance, never guesses).
- `npm run build` RC=0.
- Behavior-gate is NOT this how-to.

## how it is invoked (orchestrator role)
This is the "arrange layout" STEP of `orchestrate-create-angular-instance`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
