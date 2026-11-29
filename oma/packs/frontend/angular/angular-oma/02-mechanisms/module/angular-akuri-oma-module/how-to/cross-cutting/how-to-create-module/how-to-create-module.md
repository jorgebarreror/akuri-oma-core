---
file: how-to-create-module.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_CREATE_MODULE
summary: >-
  en: This guide shows the canonical way to bootstrap a NEW Angular module under
entry:
  required: [module-dir, entity, title]
---

# How-to: create an Angular module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: This guide shows the canonical way to bootstrap a NEW Angular module under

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

WRITE INFO: en: This guide shows the canonical way to bootstrap a NEW Angular module under
`src/app/modules/<module>/`. A module in this codebase is **routes + pages +
shared** — the folder tree below. All artifacts are produced by deterministic
builders and verified with the deterministic audit tools. The whole build is
driven by the orchestrator `angular-akuri-oma-module.md` (anchored by ANALYSIS
agents); this how-to is the procedural HOW, invoked per STEP/CHAPTER.

| es: Esta guía muestra la manera canónica de crear un NUEVO módulo Angular.
Los artefactos se generan con builders deterministas y se verifican con las
herramientas deterministas de auditoría.

## Context

en: Rules this module set enforces (unchecked in this how-to, checked by tools):
- A module lives in its own folder `src/app/modules/<module>/`.
- It owns **one** routes file `<module>.routes.ts` that exports
  `<MOD>_ROUTES: Routes` and is bridged from `app.routes.ts` via `loadChildren`.
- Its pages are lazy `loadComponent` routes, embedded under a global layout.
- DEEP page anatomy is delegated to the sibling mechanism
  `angular-akuri-oma-page` (ÅREA A: funcionamiento/datos, ÅREA B: diseño).

es: Reglas del toolset: un módulo posee un archivo de rutas canónico, páginas
lazy loadComponent embebidas bajo un layout global, y documentación en docs/.

## How

en: Objective: produce the canonical module scaffold.

| es: Objetivo: producir el scaffolding canónico del módulo.

- ### CHAPTER / STEPS

#### STEP R1 — Determine the module identity

en: Anchor the module name (kebab-case) and its absolute folder under
`src/app/modules/`. Keep it the same in every future invocation; the tools are
`--module=<name>` keyed and must be called from the module root.

es: Fije el nombre del módulo (kebab-case) y su carpeta absoluta.

#### STEP R2 — Scaffold folders

```
WRITE INFO: |core menjel| crear carpeta pages/ shopicious.

INVOKE --tool ts-node how-to/cross-cutting/how-to-create-module/tools/build-module.ts
WRITE INFO:   --module-dir <module-root>
  --action create

COLLECT --severity PASS: folders pages/ + shared/ + docs/info/ + docs/audits/ present.
```

en: The builder scaffolds empty folders (idempotent, refuses to overwrite).
`docs/audits/` is where dated run snapshots live (max 3, pruned by
`check-audits-max`).

es: El builder crea las carpetas base; `docs/audits/` guarda snapshots fechados.

#### STEP R3 — Generate the routes file

```
INVOKE --tool ts-node how-to/routing/how-to-create-routes/tools/build-routes.ts
WRITE INFO:   --module-dir <module-root> --module <name> --pages <p1,p2,...>
  --action create

COLLECT --severity PASS: <name>.routes.ts exists, exports <MOD>_ROUTES.
```

en: Produces `<module>.routes.ts` with the canonical shape:
`{ path: '', redirectTo: 'first', pathMatch: 'full' }` plus one lazy
`loadComponent` per page. Then wire on `app.routes.ts`:

```
WRITE RULE: |core router| el módulo se carga por loadChildren bajo un layout.
INVOKE --tool ts-node tools/02-audit-routes/check-app-routes-wired.ts --module=<name>
WRITE INFO: COLLECT --severity FAIL si loadChildren ausente.
INVOKE --tool ts-node tools/05-audit-layouts/check-layout-embedding.ts --module=<name>
WRITE INFO: content
```

es: Genera el archivo de rutas canónico; conéctelo en app.routes.ts bajo un
layout y verifíquelo con 02-audit-routes y 05-audit-layouts.

#### STEP R4 — Add pages/layouts

```
LOCATE los pages/<page>/ que dan forma al módulo.
WRITE INFO: LOOP cada page:
   INVOKE --tool ts-node how-to/pages/how-to-create-page/tools/build-page.ts
WRITE INFO:      --page-dir <module-root>/pages/<page> --page <page> --action create
   (anatomía profunda → angular-akuri-oma-page)
WRITE INFO: LOOP cada layout global:
   INVOKE --tool ts-node how-to/pages/how-to-create-layout/tools/build-layout.ts
WRITE INFO:      --layout-dir shared/layouts/<layout> --layout <layout> --action create
```

en: Pages are scaffolded inside the module; layouts live under the GLOBAL
`src/app/shared/layouts/<layout>/` (they wrap routes via `component:`).
REPORT that the deep page audit is delegated.

es: Las páginas se crean dentro del módulo; los layouts viven en shared/layouts
global y envuelven las rutas como `component:`.

#### STEP R5 — Document + wire unit tests

```
INVOKE --tool ts-node how-to/docs/how-to-document-module/tools/build-docs.ts
WRITE INFO:   --module-dir <module-root> --module <name> --action create
INVOKE --tool ts-node how-to/docs/how-to-report-audit/tools/build-audit-summary.ts
WRITE INFO:   --results <run>/results.json   (en STEP 10 REPORT)
```

en: Docs are canonically named (01-purpose … 04-coherence); README.md at the
module root; unit tests under business/ each with `.spec.ts`.

es: Documentación canónica docs/info/ + README.md + tests en business/.

#### STEP R6 — Verify with the audit toolchain

```
COLLECT --severity FAIL si falla cualquiera de:
   check-routes-file | check-routes-export | check-app-routes-wired |
   check-routes-redirect | check-naming-consistency | check-page-canonic |
   check-page-no-router-outlet | check-page-wired-in-routes | check-no-loose-files |
   check-shared-barrel | check-no-cross-module-imports | check-layout-embedding |
   check-layout-router-outlet | check-info-canonical | check-readme |
   check-audits-dated | check-audits-max
```

en: Final official confirmation is the deterministic gate
`run-final-gate --gate <frontend-root>/gates/audit-angular.ts` (STEP 07) and
`run-ng-test` (STEP 08).

es: La confirmación final es el gate determinista (STEP 07) y los tests (STEP 08).

## Definition of done

- CHECK `check-routes-export` PASS + `check-app-routes-wired` PASS + `check-layout-embedding` PASS.
- CHECK `check-page-canonic` PASS for every page (deep anatomy → page mechanism).
- CHECK gate PASS + `ng test` PASS + docs/info canonica + audit snapshot (max 3).

## Finished

| es: finished — módulo canónico creado y verificado.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
