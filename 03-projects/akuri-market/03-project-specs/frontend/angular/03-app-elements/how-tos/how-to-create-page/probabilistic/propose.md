---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the page SKELETON for `akuri-front` under `src/modules/<page>/`, SELECTING a
---

# Proposer — how-to-create-page (architecture, OMA page contract)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the page SKELETON for `akuri-front` under `src/modules/<page>/`, SELECTING a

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

WRITE INFO: Your job: PROPOSE the page SKELETON for `akuri-front` under `src/modules/<page>/`, SELECTING a
**page architecture template** (`--template <page-type>.<device-suffix>`). You are the
PROBABILISTIC proposer; the co-located `deterministic/build.py` GUARANTEES after you
(idempotent skeleton + route wiring + template composition from `examples/_conforming/`).

## what to propose
- An ORCHESTRATOR page (`<page>.page.ts`, standalone OnPush) that provides
  `StateService` + `DataService`, declares metadata, and renders the UNIVERSAL INTEGRATOR.
- SELECT the template that matches the page's architecture need (the templates ARE the
  deterministic solutions of this how-to; a template COMPOSES PRIMITIVES — reusable blocks
  for one region — so many headers/asides/footers/bodies can be combined). `--page` and
  `--template` are REQUIRED, NO DEFAULT — non-negotiable; you MUST request them:
  - `only-body.dtm` → a single file that IS the page (body-container + one section).
  - `header-body.dtm` → brand header (desktop ≥1024) + mobile header (<768) + body=only scroll.
  - `header-aside-page.dtm` → desktop nav header + left aside + mobile header +
    mobile/desktop footers + body=only scroll (all devices).
  - `header-aside-page.dm` → the same architecture restricted to desktop + mobile
    (tablet inherits desktop: suffix `dm` vs `dtm`).
- Everything is `examples/_conforming/`: `primitives/<region>/<type>.<suffix>.snippet`
  (building blocks) + `<page-type>.<suffix>/` (selectable composites with `template.json`
  mapping regions → primitives, and `integrator.scaffold.ts` with `{{region:<name>}}`).
- `business/` (data service + models + state service), `integrators/` (composed universal
  integrator + barrel) + `sections/` (dumb sections barrel) for non-`only-body` templates,
  `i18n/` (en/es).
- Lazy route wiring in `app.routes.ts`.
- The templates place ONLY structure (containers/rows/sections); never content, never logic.
- The page NEVER references a layout (ds-layout / main-layout). The page must be deployable in
  ANY layout with zero impediment.
- This is PHASE A (architecture) ONLY: NO api-sdk import, NO design-system import, NO logic.

## conditions of entry you must honor
- A bootstrapped + laid-out workspace exists. If not → do NOT propose.
- `--page` (kebab) is REQUIRED and must NOT already exist under `src/modules/`.
- `--template` `(<page-type>.<device-suffix>` — kebab type + '.' + non-empty chars
  from `d`/`t`/`m`) is REQUIRED — NO DEFAULT — and must resolve to a composite folder under
  `examples/_conforming/`. The page IS NOT CREATED without an explicit `--page` + `--template`
  (non-negotiable conditions; a missing either → ABORT).
- Routing present (`app.routes.ts`).
- The functional page (api-sdk call + rendering) is the ENGINEERING of `how-to-populate-page`
  (skeleton-vs-population rule).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/check.py <how-to.md> --page <built-page-dir>` PASS: the skeleton conforms to
  the OMA page contract (orchestrator, business/, integrators/, sections/, body-container +
  one section, no layout reference) and the placed structure matches the selected composite.
- `deterministic/check.py <how-to.md>` verifies the deterministic solutions under
  `examples/_conforming/`: naming `<page-type>.<device-suffix>`, primitives referenced by each
  composite exist, and every selectable composite is documented in the how-to registry.
- `deterministic/build.py --root <monorepo> --instance <name> --page <kebab> --template <page-type>.<suffix>`
  exit 0 when executed.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
