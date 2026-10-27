---
file: how-to-create-page.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_CREATE_PAGE
summary: >-
  en: Canonical recipe for a PAGE inside a module. The page is the fundamental
---

# How-to: create a page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Canonical recipe for a PAGE inside a module. The page is the fundamental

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

WRITE INFO: en: Canonical recipe for a PAGE inside a module. The page is the fundamental
element of the Angular codebase: a standalone component owning business + state
+ data over a set of sections, embedded in a LAYOUT (the page itself NEVER
renders `<router-outlet>`). This how-to scaffolds the shell; the DEEP anatomy
audit is delegated to the sibling mechanism `angular-akuri-oma-page`
(ÅREA A: funcionamiento/gestión de datos, ÅREA B: diseño/design system) which
has its own orchestrator and gates.

| es: Receta canónica de una PÁGINA dentro de un módulo. La página es el
elemento fundamental: componente standalone con business/state/data y
secciones, embebido en un LAYOUT (nunca renderiza <router-outlet>). La
auditoría anatómica profunda se delega a `angular-akuri-oma-page`.

## Context

en: Page canonical anatomy (delegated audit enforces details):

```
pages/<page>/
  <page>.page.ts         orchestrator (standalone, OnPush, pageMetadata.set)
  business/
    state/               state service per page (NPA or similar)
    data/                data services (API/HTTP)
    models/              typed models
  sections/              presentational components per section
  integrators/           adapters between business and sections
  i18n/                  translations for the page
  docs/                  page-level docs (deep audit)
```

es: Anatomía canónica de una página: page.ts + business/{state,data,models} +
sections/ + integrators/ + i18n/ + docs/.

## How

en: Objective: scaffold the page shell.

| es: Objetivo: scaffolding de la página.

- ### CHAPTER / STEPS

#### STEP P1 — Anchor inputs

en: Page name (kebab, `--page=<page>`), page folder
`<module-root>/pages/<page>/`. The page MUST be wired in the module routes
(check-page-wired-in-routes).

es: Nombre y carpeta de la página; debe quedar cableada en las rutas.

#### STEP P2 — Scaffold

```
INVOKE --tool ts-node how-to/pages/how-to-create-page/tools/build-page.ts
WRITE INFO:   --page-dir <module-root>/pages/<page> --page <page> --action create

COLLECT --severity PASS: page.ts + business/state + business/data +
  business/models + sections/ + integrators/ + i18n/ scaffolded.
```

en: The builder writes the page orchestrator shell and empty anatomy folders.
It REFUSES to overwrite a filled page (idempotent).

es: El builder escribe el shell de la página y las carpetas; NO sobrescribe.

#### STEP P3 — Verify at module level (this mechanism)

```
INVOKE --tool ts-node tools/03-audit-pages/check-page-canonic.ts <page-dir> --page=<page>
INVOKE --tool ts-node tools/03-audit-pages/check-page-no-router-outlet.ts <page-dir>
INVOKE --tool ts-node tools/03-audit-pages/check-page-wired-in-routes.ts <page-dir> --routes=[routes file] --page=<page>
WRITE INFO: COLLECT --severity FAIL si alguna falla.
```

#### STEP P4 — Delegate the deep audit

```
REPORT: la anatomía de la página (business/sections/integrators/i18n) se audita
con angular-akuri-oma-page:
   ÅREA A — funcionamiento y gestión de datos (state/data/models/integrators).
   ÅREA B — diseño y design system (sections + ds.contract.json).
INVOKE --tool ts-node <angular-akuri-oma-page>/tools/00-run-orchestrator.ts (o el entry del mecanismo)
WRITE INFO: content
```

en: The module-level mechanism only checks shape; substance is the page
mechanism's responsibility. Do not duplicate those checks here.

es: El mecanismo de módulo solo verifica forma; la sustancia es responsabilidad
del mecanismo de página.

## Definition of done

- CHECK `check-page-canonic` PASS + `check-page-no-router-outlet` PASS + `check-page-wired-in-routes` PASS.
- CHECK page deep audit passed in `angular-akuri-oma-page` (ÅREA A + ÅREA B gates).

## Finished

| es: finished — página creada y verificada (profunda → mecanismo de página).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
