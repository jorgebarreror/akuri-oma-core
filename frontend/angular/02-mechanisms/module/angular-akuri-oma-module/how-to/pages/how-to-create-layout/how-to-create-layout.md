---
file: how-to-create-layout.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_CREATE_LAYOUT
summary: >-
  en: Canonical recipe for a LAYOUT. A layout is a **page-with-layout**: the ONLY
---

# How-to: create a layout

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Canonical recipe for a LAYOUT. A layout is a **page-with-layout**: the ONLY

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

WRITE INFO: en: Canonical recipe for a LAYOUT. A layout is a **page-with-layout**: the ONLY
artifact in the codebase allowed to render `<router-outlet>`. It wraps module
routes in `app.routes.ts` (`component: <Layout>` + `loadChildren`). Layouts are
GLOBAL: they live under `src/app/shared/layouts/<layout>/`, not inside a module.
Wrapping layout components like contracts/structural shells follow the design
system (ds.contract.json).

| es: Receta canónica de un LAYOUT: página-con-layout, único artefacto
autorizado a renderizar <router-outlet>. Vive en shared/layouts global.

## Context

en: Rules enforced:
- Layout folder: `src/app/shared/layouts/<layout>/<layout>.layout.ts`.
- It renders `<router-outlet />` inside its template.
- It is used in `app.routes.ts` as the `component:` of a lazy path whose
  `loadChildren` points to `<module>.routes.ts`.
- Deep layout audit is delegated to `angular-akuri-oma-page` (kind=layout).

es: Carpetas globales shared/layouts, render de <router-outlet>, used como
component: en app.routes.ts envolviendo un loadChildren.

## How

en: Objective: scaffold a layout and wire it.

| es: Objetivo: scaffolding de un layout y conexionado.

- ### CHAPTER / STEPS

#### STEP L1 — Anchor inputs

en: Layout name (kebab, `--layout=<layout>`), folder under
`src/app/shared/layouts/<layout>/`.

es: Nombre y carpeta del layout.

#### STEP L2 — Scaffold the layout

```
INVOKE --tool ts-node how-to/pages/how-to-create-layout/tools/build-layout.ts
WRITE INFO:   --layout-dir shared/layouts/<layout> --layout <layout> --action create

COLLECT --severity PASS: <layout>.layout.ts con <router-outlet />.
```

#### STEP L3 — Wire the module under the layout

en: In `src/app/<project>/main.routes.ts` (the app-level routes), declare:

- a route with `path: '<module-path>'`,
- `component: <Layout>`,
- `loadChildren: () => import('../../modules/<module>/<module>.routes').then(m => m.<MOD>_ROUTES)`.

es: En app.routes.ts declare el path con component: <Layout> y loadChildren al
archivo de rutas del módulo.

#### STEP L4 — Verify deterministically

```
INVOKE --tool ts-node tools/05-audit-layouts/check-layout-router-outlet.ts shared/layouts
INVOKE --tool ts-node tools/05-audit-layouts/check-layout-embedding.ts <app-routes-file> --module=<name>
WRITE INFO:     -> si el módulo va bajo este layout, su entrada loadChildren debe estar
       acompañada de component: <Layout>.
COLLECT --severity FAIL si alguna falla.
```

#### STEP L5 — Delegate the deep kind=layout audit

```
REPORT: el diseño/contenido del layout se audita con angular-akuri-oma-page
(en modo layout, sin business: state/data/models — el layout es envoltura).
```

## Definition of done

- CHECK `check-layout-router-outlet` PASS + `check-layout-embedding` PASS.
- CHECK no `check-page-no-router-outlet` violation (layout is the exception).
- CHECK layout deep audit (kind=layout) in the page mechanism.

## Finished

| es: finished — layout creado, cableado y verificado.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
