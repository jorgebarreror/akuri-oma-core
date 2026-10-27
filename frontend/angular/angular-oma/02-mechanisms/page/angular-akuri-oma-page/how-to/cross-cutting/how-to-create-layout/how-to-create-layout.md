---
file: how-to-create-layout.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_CREATE_LAYOUT
summary: >-
  en: Canonical recipe for a GLOBAL LAYOUT. Layouts are the only artifacts allowed
entry:
  required: [layouts-dir, layout]
---

# How-to: create a layout

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Canonical recipe for a GLOBAL LAYOUT. Layouts are the only artifacts allowed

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

WRITE INFO: en: Canonical recipe for a GLOBAL LAYOUT. Layouts are the only artifacts allowed
to render `<router-outlet>`; they live under `shared/layouts/<layout>/` and are
referenced from `app.routes.ts` as `{ path: ..., component: <Layout> }`. The
page gate audits them with `--kind=layout` (structure = just the universal
integrator kind check + router-outlet; design = full ds.contract).

| es: Receta canónica de un LAYOUT global. Único artefacto que renderiza
<router-outlet>; vive en shared/layouts/<layout>/; se audita con --kind=layout.

## Context

en: Layout canonical anatomy:

```
shared/layouts/<layout>/
  <layout>.layout.ts     standalone, OnPush, host 'flex flex-col h-full w-full'
  <layout>.layout.html   ds-container(role=page)→(role=body) + <router-outlet>
```

es: Anatomía de un layout: .layout.ts standalone/OnPush + .layout.html con la
cadena ds-container(role=page)→(role=body) y <router-outlet>.

## How

en: Objective: scaffold a layout that satisfies the layout contract and is
recognized by the gate as kind=layout.

| es: Objetivo: scaffolding de un layout canónico.

- ### CHAPTER / STEPS

#### STEP L1 — Anchor inputs

en: Layout name (kebab, `--layout=<name>`), layouts root = the parent of
`shared/` (the gate resolves `<root>/../shared/layouts`).

es: Nombre del layout y raíz; el gate resuelve shared/layouts junto a modules/.

#### STEP L2 — Scaffold

```
INVOKE --tool ts-node how-to/cross-cutting/how-to-create-layout/tools/build-layout.ts
WRITE INFO:   --layouts-dir <apps-root>/shared/layouts --layout <name> --action create
```

en: The builder writes `.<name>.layout.ts` (standalone, OnPush, host) and
`.<name>.layout.html` (role=page → role=body, ds-header, `<router-outlet>`).

es: El builder escribe .layout.ts y .layout.html canónicos.

#### STEP L3 — Wire in app routes

en: Reference the layout as the shell of a routed group in `app.routes.ts`:
`{ path: '', component: <LayoutClassName>, loadChildren: () => ... }`.

es: Referenciar el layout en app.routes.ts como componente raíz con loadChildren.

#### STEP L4 — Run the layout gate

```
INVOKE --tool ts-node tools/04-run-gate/run-page.ts
WRITE INFO:   --root <modules-root> --kind layout --domain both
```

en: check-universal-integrator (kind=layout) accepts NO integrator and requires
`<router-outlet>`; design checks enforce the layout contract
(ds-container/role=body, header rules).

es: El gate kind=layout exige router-outlet y el contrato de diseño completo.

## Definition of done

- CHECK gate `--kind=layout --domain=structure` exit 0.
- CHECK gate `--kind=layout --domain=design` exit 0.
- CHECK `<layout>.layout.html` renders exactly one `<router-outlet>`.
- CHECK layout referenced in app.routes.ts.

## Finished

| es: finished — layout creado y verificado por el gate (kind=layout).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
