---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic mechanism to audit and fix an **Angular page or layout** in
---

# angular-akuri-oma-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Deterministic mechanism to audit and fix an **Angular page or layout** in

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

WRITE INFO: en: Deterministic mechanism to audit and fix an **Angular page or layout** in
the Akuri-OMA projects. A page is a standalone component owning business + state
+ data over a set of sections, embedded in a LAYOUT (the page itself NEVER
renders `<router-outlet>`). Layouts are global (`shared/layouts/<layout>/`) and
are the ONLY artifacts that render `<router-outlet>`.

| es: Mecanismo determinista para auditar y arreglar una PÁGINA o LAYOUT
Angular. La página es standalone con business/sections/integrators embebida en
un layout; el layout global es el único que renderiza <router-outlet>.

## Roles

- **Orchestrator**: `angular-akuri-oma-page.md` — the runnable procedure
  (9 STEPS) that anchors ANALYSIS agents; every STEP invokes deterministic
  tools under `tools/` and COLLECTs results. Gates stream into
  `docs/audits/audit-<ts>/`.
- **Audit tools**: `tools/` — tiny TypeScript checkers,
  `#!/usr/bin/env ts-node`, EXIT `0=PASS, 1=FAIL, 2=usage/special`. Resolved
  via `tools/barrel.yaml`. Two families:
  - **ÅREA A — structure** (`02-audit-architecture`): page-shape,
    universal-integrator, routes, section-architecture, state-business,
    functional-states, spec-drift, section-content-origin.
  - **ÅREA B — design** (`03-audit-design`): semantic-tokens, component-usage,
    icons, no-hardcode, dark-mode, layout-contract — all DATA-DRIVEN from
    `ds.contract.json`.
  - Plus `01-locate-page` (locate), `04-run-gate/run-page.ts` (gate runner),
    `05-run-build/run-ng-build.ts` (real build probe), `06-report` (summary +
    prune).
- **Builders / how-tos**: `how-to/` — recipes + idempotent builders
  (`build-*.ts`, `--action create|audit|fix`, shared `lib/tsgen.ts`) that
  CREATE/FIX what `tools/` AUDITS.
- **Design contract**: `tools/03-audit-design/ds.contract.json` — tokens,
  ds-* catalog, required container chain, color exclusions, dark-mode hook,
  layout contract.

## Module vs. page mechanism

en: The sibling **`angular-akuri-oma-module`** audits the module SHAPE and
delegates the DEEP anatomy of each page to THIS mechanism. Therefore the page
gate expects the page to live inside a module that owns `<module>.routes.ts`
wiring it lazily (check-routes of ÅREA A).

es: el mecanismo de módulo audita la forma y delega la anatomía profunda de cada
página a este mecanismo; por eso el gate de página exige que el módulo padre
la referencie en sus rutas.

## Run flow (summary)

1. **STEP 01** entry-gate + locate page/layout folder.
2. **STEP 02** ÅREA A — structure gate (`tools/04-run-gate/run-page.ts
   --domain=structure`): 8 checks (shape, integrator, routes, sections, state,
   functional-states, spec-drift, content-origin).
3. **STEP 03** ÅREA B — design gate (`--domain=design`): 6 checks against
   ds.contract.json.
4. **STEP 04–06** per-section/artefact drills (section roots, integrator
   purity, i18n).
5. **STEP 07** final gate both areas across pages + layouts (kind=page|layout).
6. **STEP 08** run-ng-build (standalone compile probe) — non-blocking.
7. **STEP 09** REPORT: check-audit-summary + build-audit-summary renders
   `00-summary.md` from `results.json`; prune old runs (max 3, archived).

## Verify

en: A page/layout is production-ready only when both gates report
`PASS — FAILs=0, WARNs=0`.

| es: una página/layout está production-ready solo cuando ambos gates quedan
0 FAIL / 0 WARN.

## Verified by

`ts-node` smoke of every tool (EXIT 0/1/2) on scaffolded fixtures (page from
build-page, layout from build-layout) + full gate regression on both kinds.

---

en: Akuri-OMA · technologies/angular/angular-akuri-oma-page
es: Akuri-OMA · tecnologías/angular/mecanismo de página.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
