---
file: how-to-create-page.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_CREATE_PAGE
summary: >-
  en: Recipe for a PAGE inside a module. The declared level decides the anatomy — VL1/FL0 is
  the simple case and creates no sections, integrators or business layer.
entry:
  required: [root, page]
  optional: [view, function]
  defaults:
    view: VL1
    function: FL1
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

WRITE INFO: en: Recipe for a PAGE inside a module. The page is a standalone component embedded
in a LAYOUT (it NEVER renders `<router-outlet>`). **The declared level decides what exists**;
the constructor creates nothing the page did not declare.

| es: Receta de una PÁGINA. La página es standalone y se embebe en un LAYOUT (nunca renderiza
`<router-outlet>`). **El nivel declarado decide qué existe**; el constructor no crea nada que la
página no haya declarado.

## Context

en: Level first, anatomy second. Choose the LOWEST level that is true; the constructor builds
exactly that. The simple case is the default.

| Level | Creates | Forbids |
|---|---|---|
| `VL1` | one `<page>.page.ts` with an inline template, spine `page → area(body)` | `sections/`, `integrators/` |
| `VL2` | + `sections/<page>-root.section.ts` + barrel; spine `page → area(body) → section` | `integrators/` |
| `VL3` | + `integrators/<page>.universal.integrator.ts` | — |
| `VL4` | + sections, config/data-driven composition | — |
| `FL0` | nothing in `business/` | state/data/models/contracts |
| `FL1..FL4` | `business/{contracts,state,data,models}` | — |

```
VL1 + FL0  pages/<page>/<page>.page.ts                    ← minimal, one file
VL1 + FL1  + business/{contracts,state,data,models}
VL2 + FL1  + sections/<page>-root.section.ts + index.ts
VL3 + FL1  + integrators/<page>.universal.integrator.ts
```

```
pages/<page>/
  <page>.page.ts              orchestrator (standalone, OnPush, @akuri-page, pageMetadata.set)
  business/                   ONLY FL1+: contracts/ · state/ · data/ · models/
  sections/                   ONLY VL2+: <page>-<id>.section.ts + index.ts (barrel)
  integrators/                ONLY VL3+: <page>.universal.integrator.ts (@Input/@Output)
  i18n/                       <page>.i18n.json — flat, no keys inlined
  docs/audits/                audit snapshots (bounded, pruned)
```

es: Primero el nivel, después la anatomía. Elige el nivel MÁS BAJO que sea verdad; el constructor
construye exactamente eso. El caso simple es el default.

> A level that forbids an artifact is enforced by the gate: declaring `VL1` while keeping
> `sections/` FAILS `page-conformance-declared`. The declaration is a promise in both directions.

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
WRITE INFO:   --root <page-root-parent> --page <page> [--view VL1..VL4] [--function FL0..FL4] --action create
```

en: The builder writes the orchestrator, then **only the artifacts the declared level requires**.
The level resolution order is `--view/--function` > the page's own `@akuri-page` block > `VL1/FL1`.
It is idempotent: `create` writes only what is absent, `audit` verifies, `fix` restores canonical
content. It never deletes an existing directory.

es: El builder escribe el orquestador y **solo lo que el nivel declarado exige**. Resolución:
flags > bloque `@akuri-page` > `VL1/FL1`. Idempotente y nunca borra directorios existentes.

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
