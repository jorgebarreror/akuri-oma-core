---
file: how-to-create-page.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_CREATE_PAGE
summary: >-
  en: Canonical recipe for a PAGE inside a module, creating the DEEP anatomy that
entry:
  required: [root, page]
---

# How-to: create a page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Canonical recipe for a PAGE inside a module, creating the DEEP anatomy that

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

WRITE INFO: en: Canonical recipe for a PAGE inside a module, creating the DEEP anatomy that
`angular-akuri-oma-page` audits (ÅREA A: funcionamiento/arquitectura, ÅREA B:
diseño/design system). The page is a standalone component owning business +
state + data over a set of sections, embedded in a LAYOUT (the page itself
NEVER renders `<router-outlet>`).

| es: Receta canónica de una PÁGINA. La página es standalone con
business/state/data y secciones, embebida en un LAYOUT (nunca renderiza
<router-outlet>). Audita contra ÁREA A y ÁREA B de este mecanismo.

## Context

en: Page canonical anatomy:

```
pages/<page>/
  <page>.page.ts              orchestrator (standalone, OnPush, pageMetadata.set)
  business/
    state/                    <page>.state.service.ts — reactive signals
    data/                     <page>.data.service.ts — ApiSdk/repository, NO raw HttpClient
    models/                   <page>.model.ts — typed models (FU-D)
  sections/                   presentational per section:
    <page>-<id>.section.ts + <page>-<id>.section.html
    index.ts (barrel)
  integrators/                ONE <page>.universal.integrator.ts (pure, @Input/@Output)
  i18n/                       <page>.i18n.json — flat, no keys inlined
  docs/audits/                audit snapshots (bounded, pruned)
```

es: Anatomía canónica de página: page.ts + business/{state,data,models} +
sections/ (barrel index.ts) + integrators/ (un único universal integrator) +
i18n/ + docs/audits/.

## How

en: Objective: scaffold the page shell with canonical content, then verify it
against the mechanism gates.

| es: Objetivo: scaffolding de la página y verificación por el gate.

- ### CHAPTER / STEPS

#### STEP P1 — Anchor inputs

en: Page name (kebab, `--page=<page>`), page root folder as given to the gate
(`--root`). The page MUST live inside a module that owns `<module>.routes.ts`
wiring it lazily (loadComponent/loadChildren) — see check-routes.

es: Nombre y carpeta de la página; debe estar dentro de un módulo con rutas.

#### STEP P2 — Scaffold

```
INVOKE --tool ts-node how-to/cross-cutting/how-to-create-page/tools/build-page.ts
WRITE INFO:   --root <page-root-parent> --page <page> --action create
```

en: The builder writes the orchestrator, business/{state,data,models}, sections
(root section + barrel), the universal integrator, i18n and docs/audits. It is
idempotent: `create` writes only what is absent, `audit` verifies, `fix`
restores canonical content.

es: El builder escribe la anatomía completa. Idempotente: create/audit/fix.

#### STEP P3 — Run the gate

```
INVOKE --tool ts-node tools/04-run-gate/run-page.ts
WRITE INFO:   --root <modules-root> --page <page> --kind page --domain both
```

en: ÅREA A (structure) — page-shape, universal-integrator, routes,
section-architecture, state-business, functional-states, spec-drift,
section-content-origin, layout-match. ÅREA B (design) — semantic-tokens,
component-usage, icons, no-hardcode, dark-mode, layout-contract. Both gates
must report `PASS — FAILs=0, WARNs=0`.

es: El gate audita ÁREA A (estructura) y ÁREA B (design system); ambas deben
quedar PASS 0/0. layout-match verifica coherencia: pageMetadata.layout debe
coincidir con un layout de la cadena de montaje real en app.routes.ts.

#### STEP P4 — Verify the real build

```
INVOKE --tool node tools/dist/05-run-build/run-ng-build.js <module-root>
WRITE INFO:    (la página registrada en <module>.routes.ts DEBE compilar standalone).
```

en: Standalone pages must compile; a page without its template/imports fails the
real build even if the gate passed.

## Definition of done

- CHECK gate ÅREA A `--domain=structure` exit 0 (0 FAIL / 0 WARN).
- CHECK gate ÅREA B `--domain=design` exit 0 (0 FAIL / 0 WARN).
- CHECK `ng build` (run-ng-build) exit 0.
- CHECK docs/audits contains at most 3 snapshots.

## Finished

| es: finished — página creada y verificada por el gate en ambas áreas.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
