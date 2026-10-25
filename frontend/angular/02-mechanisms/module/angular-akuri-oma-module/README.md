---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic mechanism to build, audit and fix an **Angular module** in
---

# angular-akuri-oma-module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Deterministic mechanism to build, audit and fix an **Angular module** in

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

WRITE INFO: en: Deterministic mechanism to build, audit and fix an **Angular module** in
the Akuri-OMA projects. "Module" here means: a folder under
`src/app/modules/<module>/` that owns one routes file (`<module>.routes.ts`,
exporting `<MOD>_ROUTES`, lazy-loaded from `app.routes.ts` under a global
layout) and a set of **pages** — the fundamental element, each a standalone
component embedded in a layout, NEVER rendering `<router-outlet>`.

| es: Mecanismo determinista para construir, auditar y arreglar un MÓDULO
Angular. Un módulo = rutas + páginas + shared, embebido en un layout.

## Roles

- **Orchestrator**: `angular-akuri-oma-module.md` — the runnable procedure
  (10 STEPS) that anchors ANALYSIS agents; every STEP invokes deterministic
  tools under `tools/` and COLLECTs results.
- **Audit tools**: `tools/` (9 step-families) — tiny TypeScript checkers,
  `#!/usr/bin/env ts-node`, EXIT `0=PASS, 1=FAIL, 2=usage/special`. Resolved
  via `tools/barrel.yaml`.
- **Builders / how-tos**: `how-to/` — recipes + idempotent builders
  (`build-*.ts`, `--action create|audit|fix`, shared `lib/tsgen.ts`) that
  CREATE/FIX what `tools/` AUDITS.
- **Contracts**: `package.json`, `tsconfig.json`. The design language is ADL, owned
  by `akuri-adl`; this pack consumes it and never keeps a vocabulary of its own.

## Anatomy audit vs. deep page audit

en: This mechanism audits the module SHAPE deterministically. The DEEP anatomy
of each page (business/state/data/models, sections, integrators, i18n) is
DELEGATED to the sibling mechanism **`angular-akuri-oma-page`**
(ÅREA A: funcionamiento/gestión de datos · ÅREA B: diseño/design system).

es: este mecanismo audita la forma del módulo; la anatomía profunda de cada
página se delega al mecanismo de página (ÁREA A / ÁREA B).

## Run flow (summary)

1. **STEP 01** entry-gate + locate module folder + make `docs/audits/audit-<ts>`.
2. **STEP 02** `02-audit-routes`: routes file exists, exports `<MOD>_ROUTES`,
   canonical redirect, wired via loadChildren from `app.routes.ts`.
3. **STEP 03** `03-audit-pages`: each page canonical, no router-outlet, wired in
   routes, `pages/` no loose files.
4. **STEP 04** `04-audit-shared`: shared barrel + no cross-module imports.
5. **STEP 05** `05-audit-layouts`: module embedded under a global layout +
   every layout owns `<router-outlet>`.
6. **STEP 06** `06-audit-docs`: docs/info canonical (01-04) + no filler +
   README + audits dated (max 3).
7. **STEP 07** `run-final-gate` on `<frontend-root>/gates/audit-angular.ts`.
8. **STEP 08** `08-run-unit-tests`: `ng test` on the module's specs.
9. **STEP 09** `09-audit-docs-content`: references exist, built==declared,
   README substance.
10. **STEP 10** REPORT: `build-audit-summary` renders `audit.summary.md` from
    `results.json`; prune old runs (keep 3). Runs even when the gate FAILs.

## Verified by

`check-index-coverage` (codebase-memory) on this toolset + `ts-node` smoke of
every tool (EXIT 0/1/2).

---

en: Akuri-OMA · technologies/angular/angular-akuri-oma-module
es: Akuri-OMA · tecnologías/angular/mecanismo de módulo.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
