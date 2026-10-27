---
file: how-to-create-routes.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_CREATE_ROUTES
summary: >-
  en: Canonical recipe for the routes file of an Angular module. The module owns
---

# How-to: create the module routes file

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Canonical recipe for the routes file of an Angular module. The module owns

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

WRITE INFO: en: Canonical recipe for the routes file of an Angular module. The module owns
exactly ONE routes file; routing is **file-based and centralized**: the module
export const `<MOD>_ROUTES` is lazy-loaded from `app.routes.ts` under a global
layout. Pages are lazy `loadComponent` routes scoped to the module path.

| es: Receta canónica del archivo de rutas de un módulo Angular. Enrutado
file-based y centralizado: las rutas del módulo se cargan por loadChildren
desde app.routes.ts bajo un layout global.

## Context

en: Rules this module set enforces (unchecked in this guide, checked by tools):
- One file `<module>.routes.ts` at the module root exporting
  `export const <MOD>_ROUTES: Routes`.
- The first route is a canonical redirect
  `{ path: '', redirectTo: '<first>', pathMatch: 'full' }`.
- Every page route uses lazy `loadComponent: () => import(...)`.

es: Un archivo de rutas, una constante `<MOD>_ROUTES`, redirect canónico y
páginas lazy loadComponent.

## How

en: Objective: generate `<module>.routes.ts`.

| es: Objetivo: generar `<module>.routes.ts`.

- ### CHAPTER / STEPS

#### STEP R1 — Anchor inputs

en: Module name (kebab), module folder under `src/app/modules/<module>/`, and
the ordered list of pages (first = default redirect target).

es: Nombre del módulo, carpeta y lista ordenada de páginas.

#### STEP R2 — Generate the file

```
WRITE INFO: las rutas del módulo habilitan una SPA de páginas standalone.

INVOKE --tool ts-node how-to/routing/how-to-create-routes/tools/build-routes.ts
WRITE INFO:   --module-dir <module-root> --module <name> --pages <p1,p2,...>
  --action create

COLLECT --severity PASS: <name>.routes.ts generado.
```

#### STEP R3 — Verify deterministically

```
INVOKE --tool ts-node tools/02-audit-routes/check-routes-file.ts <module-root> --module=<name>
INVOKE --tool ts-node tools/02-audit-routes/check-routes-export.ts <file> --module=<name>
INVOKE --tool ts-node tools/02-audit-routes/check-routes-redirect.ts <file>
INVOKE --tool ts-node tools/02-audit-routes/check-app-routes-wired.ts <app-routes-file> --module=<name>
WRITE INFO: COLLECT --severity FAIL si cualquiera devuelve EXIT 1.
```

en: all tools are PASS if exit 0, FAIL if exit 1.

es: todas las herramientas pasan si EXIT 0; fallan si EXIT 1.

## Definition of done

- CHECK `check-routes-export` PASS, `check-app-routes-wired` PASS, `check-routes-redirect` PASS.
- CHECK the module is embedded under a layout in `app.routes.ts`.

## Finished

| es: finished — rutas del módulo creadas y verificadas.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
