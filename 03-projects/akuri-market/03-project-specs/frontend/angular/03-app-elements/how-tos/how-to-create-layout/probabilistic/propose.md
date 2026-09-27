---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the layout SKELETON for `akuri-front` under `shared/layouts/<tier>/`. You are
---

# Proposer — how-to-create-layout (architecture, OMA layout contract)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the layout SKELETON for `akuri-front` under `shared/layouts/<tier>/`. You are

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

WRITE INFO: Your job: PROPOSE the layout SKELETON for `akuri-front` under `shared/layouts/<tier>/`. You are
the PROBABILISTIC proposer; the co-located `deterministic/build.py` GUARANTEES after you
(idempotent skeleton + route wiring).

## what to propose
- An ORCHESTRATOR layout (`<tier>.layout.ts`, standalone OnPush) that provides
  `StateService` + `DataService`, declares metadata, and renders the UNIVERSAL INTEGRATOR.
  A layout IS a page; the ONLY difference is the page-container.
- `business/` (data service + models + state service), `integrators/` (universal integrator +
  barrel), `sections/` (dumb sections barrel: header-desktop, header-mobile, footer-mobile),
  `i18n/` (en/es).
- Lazy route wiring in `app.routes.ts` (the layout hosts child module routes via loadChildren;
  the URL contract is `/tier/module/page`).
- The integrator composes, in order: **desktop header** (visible ≥1024px) → **mobile header**
  (visible <1024px) → optional aside (desktop rail) → **page-container** (a section that fills
  ALL available space below header / above footer, flex-1, containing a single
  `<router-outlet/>`) → **mobile footer** (visible <1024px).
- Desktop/mobile split via the shared breakpoint token (`--ds-bp-lg`, 1024px) or the layout
  state's breakpoint signal — NEVER a hardcoded width in a section.
- The layout NEVER references a concrete routed page module: it hosts only `<router-outlet/>`.
- This is PHASE A (architecture) ONLY: NO api-sdk import, NO design-system import, NO logic.

## conditions of entry you must honor
- A bootstrapped + laid-out workspace exists. If not → do NOT propose.
- Tier name kebab-case and not already present under `shared/layouts/`.
- Routing present (`app.routes.ts`).
- The functional shell (real nav tree, user actions) is the ENGINEERING of the populate phase
  (skeleton-vs-population rule).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/check.py <how-to.md> --layout <built-layout-dir>` PASS: the skeleton conforms
  to the OMA layout contract (orchestrator, business/, integrators/, sections/,
  header-desktop + header-mobile + footer-mobile, page-container with router-outlet, no
  concrete page module).
- `deterministic/build.py --root <monorepo> --instance <name> --tier <kebab>` exit 0 when
  executed.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
