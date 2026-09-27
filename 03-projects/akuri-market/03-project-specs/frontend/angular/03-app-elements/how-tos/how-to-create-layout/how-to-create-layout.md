---
file: how-to-create-layout.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CREATE_LAYOUT
summary: Produce the canonical app-shell skeleton — the OMA layout contract: a layout that behaves
---

# How-To — Create Layout (architecture / skeleton, OMA layout contract)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce the canonical app-shell skeleton — the OMA layout contract: a layout that behaves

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

WRITE INFO: > File: 03-project-specs/frontend/angular/03-app-elements/how-tos/how-to-create-layout/how-to-create-layout.md
> Constructs: the `shared/layouts/<tier>/` SKELETON for an application layout (app-shell). A
> layout follows the SAME OMA page contract (orchestrator → integrator → sections), with ONE
> difference: its integrator contains a **page-container** with a `<router-outlet/>` that fills
> all the available space below the header and above the footer (if present).
> PHASE A ONLY (architecture): real sections content (nav trees, user actions) is the
> ENGINEERING of the populate phase.
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: used by the bootstrap orchestrator once the instance is live; creates the layout
> home, NOT the functional shell.

## purpose
Produce the canonical app-shell skeleton — the OMA layout contract: a layout that behaves
EXACTLY like a page (orchestrator provides state, renders a universal integrator, never renders
content directly) with the sole structural difference of hosting a `page-container` whose
`<router-outlet/>` renders the routed module pages.

## architecture (what to build — the skeleton)

### Layout contract (OMA)
- A layout IS a page (same contract as `how-to-create-page`): it is the ORCHESTRATOR that
  provides `StateService` (+ `DataService` when the shell needs data), declares its metadata,
  and renders the UNIVERSAL INTEGRATOR. It never renders content directly. — MUST
- **The ONLY difference from a page**: the layout's integrator contains a
  `page-container` (a `data-container="page-container"` that owns the routed pages) whose
  content is a single `<router-outlet/>`. — MUST
- The `page-container` MUST occupy ALL the available space below the header and above the
  footer (flex-1 / min-h-0 + overflow-y-auto), so every routed page gets the full viewport
  area. — MUST
- A layout MUST provide: a **desktop header** (visible ≥1024px), a **mobile header**
  (visible <1024px, replaces the desktop one), a **mobile footer** (fixed/normal bar visible
  <1024px), and the `page-container`. An `aside` (desktop rail) is OPTIONAL. — MUST
- Desktop/mobile split: the DESKTOP header is hidden below the breakpoint; the MOBILE header
  and the MOBILE footer are hidden at/above it. Use the shared breakpoint token
  (`--ds-bp-lg`, 1024px) or the layout state's breakpoint signal — never a hardcoded width in
  a section. — MUST
- The layout NEVER knows the routed pages: it hosts a `<router-outlet/>` and nothing else
  about them (page independence, mirror of the page contract). — MUST

```
shared/layouts/<tier>/
  <tier>.layout.ts                        # ORCHESTRATOR: providers + metadata + renders integrator
  <tier>.routes.ts                        # lazy route: { path: '<tier>', loadComponent: () => <Tier>Layout }
  business/
    data/<tier>.data.service.ts           # shell data access (nav config, user) — api-sdk in real shell
    models/<tier>.model.ts                # typed contracts
    state/<tier>.state.service.ts         # shell state (breakpoints + nav registry + drawers)
  integrators/
    <tier>-universal.integrator.ts        # composes header-desktop | header-mobile | aside?
                                            #   page-container (router-outlet) | footer-mobile
    index.ts
  sections/
    header-desktop.section.ts             # visible ≥1024px (hidden below)
    header-mobile.section.ts              # visible <1024px (hidden at/above)
    footer-mobile.section.ts              # visible <1024px (hidden at/above)
    index.ts
  i18n/
    en.json
    es.json
  index.ts                                # barrel
```

### Dumb sections
- A section is an independent file that renders ONLY: reads state (injected) or inputs,
  never mutates, never routes, never does http. — MUST
- A section knows NOTHING about the layout or the other sections. — MUST
- Header/footer/aside sections are dumb; the integrator decides their POSITION + visibility
  breakpoints (desktop vs mobile). — MUST

## engineering (how it connects — at this level)
- The route is lazily declared from `app.routes.ts` (wiring stub) and hosts child module
  routes (loadChildren) — the URL contract is `/tier/module/page`. — MUST
- The orchestrator component is standalone + OnPush. — MUST
- THIS how-to adds NO api-sdk import, NO design-system import, NO logic — that is the
  populate phase. — MUST
- The skeleton compiles (empty standalone orchestrator + a valid minimum: header-desktop,
  header-mobile, footer-mobile, page-container with `<router-outlet/>` is a conforming layout).
  — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST
- A bootstrapped + laid-out workspace exists. — MUST
- `--tier` (kebab) is valid and NOT already present under `shared/layouts/`. — MUST
- Routing is present (`app.routes.ts`). — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell> --tier <kebab>`.
   It creates the layout skeleton (orchestrator + routes stub + business/ + integrators/ +
   sections/ barrels + desktop/mobile header + mobile footer + page-container, idempotently)
   and wires the lazy route into `app.routes.ts`.
2. Verify: skeleton files present; route wired; page-container with router-outlet present.
3. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies root/instance/tier, never guesses).
- The layout skeleton conforms to the OMA layout contract: orchestrator present,
  integrators/ + sections/ present, `business/` present, desktop header + mobile header +
  mobile footer + `page-container` with `<router-outlet/>` present. — MUST
- The layout DOES reference the router-outlet (page-container) but NEVER a concrete routed
  page module. — MUST
- `npm run build` RC=0.
- The FUNCTIONAL shell (real nav tree, user actions) is NOT this how-to; it is the
  engineering gate of the populate phase.

## how it is invoked (orchestrator role)
This how-to is the PHASE A skeleton of the layout. The populate phase builds the real shell
against the design system + nav registries.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
