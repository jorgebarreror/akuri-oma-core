---
file: angular-akuri-html-to-page.md
doc-type: ORCHESTRATOR
level: L3
area: A2
position: 1
title: CONVERT_HTML_TO_AKURI_OMA_PAGE
summary: Orchestrated conversion into a canonical Akuri-OMA Angular page through a
  4-phase protocol with three entry routes (design-first from a preliminary HTML design,
  business-logic-first from the api-sdk inventory, existing-page by normalizing an
  already-built page without losing its key elements), using the design system and mock
  data switchable to the api-sdk. The page verdict is delegated to
  angular-akuri-oma-page (A+B).
scope: the angular-akuri-html-to-page specification
---

# 🧩 CONVERT_HTML_TO_AKURI_OMA_PAGE

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Deterministic mechanism that ingests a plain **HTML/CSS/JS page** and produces (1) a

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

WRITE INFO: en: Deterministic mechanism that ingests a plain **HTML/CSS/JS page** and produces (1) a
**proposal** — the integration plan that maps the HTML onto the Akuri-OMA ontology — and
(2) the **canonical Angular page**: orchestrator + universal integrator + dumb sections +
`business/{state,data,models}`. Data is **local mock** by default and switches to the
**api-sdk** in one flag. The design system is the vocabulary; the page is verified by the
sibling gate `angular-akuri-oma-page` (ÁREA A + ÁREA B).

es: Mecanismo determinista que ingiere una página **HTML/CSS/JS** (diseño preliminar) y
produce (1) una **propuesta** (plan de integración HTML→OMA) y (2) la **página Angular
canónica**. Data mock local conmutable al **api-sdk**; vocabulario del **design system**;
veredicto delegado a `angular-akuri-oma-page` (ÁREA A + ÁREA B).

WRITE INFO: en: three entry routes converge on the same artifact — `design-first` (a preliminary
design exists and is analyzed), `business-logic-first` (no preliminary design: inventory the
api-sdk/backend/DB and propose the design over data known to exist) and `existing-page` (a page is
already built badly: normalize it into the canonical anatomy WITHOUT losing its key elements).
Only phases 1–2 differ.

| es: tres rutas de entrada convergen en el mismo artefacto — `design-first` (hay diseño
preliminar y se analiza), `business-logic-first` (no hay diseño preliminar: se inventaría el
api-sdk/backend/BD y se propone el diseño sobre datos que existen) y `existing-page` (ya existe
una página mal construida: se normaliza al esqueleto canónico SIN perder sus elementos clave).
Solo difieren las fases 1–2.

## Scope

| Input | Anchor (user-supplied) | Output | Verdict |
|---|---|---|---|
| `html + css + js` (diseño preliminar) | módulo destino · design system · api-sdk (fase 4) | página OMA canónica + propuesta | `angular-akuri-oma-page` A+B |
| `*.page.ts` Angular ya construido (ruta `existing-page`) | módulo destino · design system | misma página, normalizada + inventario de elementos clave | `angular-akuri-oma-page` A+B |

## Protocolo — 4 fases, 3 rutas de entrada

WRITE RULE: la única diferencia entre rutas es **cuál es el punto de partida**. Cambia la
fase 1 (de dónde arranca el análisis) y la fase 2 (cómo se obtiene la página); las fases 3
y 4 son idénticas y **convergen en el mismo artefacto**, la página Akuri-OMA canónica.

| Fase | design-first — SÍ hay diseño preliminar | business-logic-first — NO hay diseño preliminar | existing-page — YA existe la página | Verificación |
|---|---|---|---|---|
| 1 | `1-analyze-html` — analizar el diseño preliminar (HTML/CSS/JS) | `1-inventory-api-sdk` — inventariar api-sdk / backend / BD: qué datos existen | `1-analyze-source` — snapshot de la página + split de su markup + inventario de elementos clave | `check-proposal` |
| 2 | `2-convert-mock` — modelos propuestos + datos en forma de mock | `2-propose-design` — diseñar sobre datos que existen; modelos alineados al backend desde el inicio | `2-normalize` — reordenar al esqueleto OMA reemitiendo el markup verbatim; `business/` intacto | `check-proposal` + `check-normalize` |
| 3 | `3-adjust-design` — ajustes manuales del diseño | igual | igual | gate A+B (**aprueba el diseño**) |
| 4 | `4-wire-logic` — data real + conexión al api-sdk | igual | igual | `check-proposal` + gate |

WRITE RULE: la fase 3 sólo admite `--action=audit` (nunca `fix` sobre ediciones manuales);
`docs/proposal/` es derivado y siempre se refresca, el código de la página no.

El plan registra `protocol{route,phase,phases}`; `check-proposal` lo valida.

## Anatomy

- **Orchestrator**: this file — the 4 phases; every phase invokes a deterministic tool/builder.
- **Tools** (`tools/`, `#!/usr/bin/env ts-node`, EXIT `0=PASS,1=FAIL,2=usage`, `barrel.yaml`):
  - `01-locate-input/check-input` (**HARD ENTRY** fases 1–2: HTML + módulo + DS; api-sdk es
    la ancla de la fase 4 — si falta, sólo WARN).
  - `02-audit-proposal/check-proposal` (plan = contrato).
  - `03-run-gate/run-html-to-page` (delega el gate A+B del mecanismo hermano).
  - `04-report/check-run-summary`, `04-report/prune-runs`.
  - `05-audit-normalize/check-normalize` (gate de la ruta `existing-page`: nada clave
    se pierde y ningún arranque de sección es un `@else` huérfano).
- **Builders / how-to**: `how-to/cross-cutting/how-to-html-to-page` (`analyze-html.ts`,
  `analyze-source.ts`, `build-html-page.ts`, `--action create|audit|fix`) +
  `how-to/docs/how-to-report-run`.
- **Libs**: `how-to/lib/analyze.ts` (HTML→plan), `how-to/lib/source.ts` (página Angular
  → markup preservado + inventario), `how-to/lib/tsgen.ts`.

## STEPS

- **FASE 1 — ANALYZE** (`protocol.phase = 1`). `check-input --html <p> --module-root <abs>
  --design-system <abs> --page <kebab> [--api-sdk <abs>]` (falta un ancla de 1–2 → ABORT;
  api-sdk ausente → WARN). `analyze-html … --protocol=<route>` →
  `docs/proposal/integration.plan.json` + `proposal.md`. `check-proposal <pageRoot>` (0 FAIL).
  - design-first: el análisis parte del diseño preliminar.
  - business-logic-first: el análisis parte del inventario api-sdk/backend/BD.
  - existing-page: `analyze-source --page-file <abs .page.ts>` → snapshot
    `docs/source/original.page.ts.txt`, `docs/source/sections/*.html` e inventario
    `docs/proposal/source.inventory.json` (textos, handlers, `state.*`, ids, negocio).
- **FASE 2 — CONVERT** (`protocol.phase = 2`). `build-html-page … --action=create`; genera
  orquestador, integrator (cadena `ds-container page→container→row→section`), secciones,
  business (state + data mock + modelos), i18n, docs y wire de rutas (fichero compartido,
  se parchea). `check-proposal` de nuevo.
  - existing-page: `--protocol=existing-page --action=fix` — el integrador es la plantilla
    original con cada bloque cambiado por su slot, las secciones reemiten su markup
    preservado y `business/` + `i18n/` **no se regeneran**; `check-normalize <pageRoot>`
    (0 FAIL).
- **FASE 3 — ADJUST (manual).** El diseño se edita a mano; los builders SOLO con
  `--action=audit`. `run-html-to-page --page-root <abs>` delega en `angular-akuri-oma-page`
  (`--domain=both`): PASS solo con 0 FAIL / 0 WARN en ambas áreas — ese gate **aprueba el
  diseño**.
- **FASE 4 — WIRE LOGIC.** `business/data/<page>.data.service.ts`: `useMock = false` + el
  endpoint del api-sdk mapeado al modelo de la página; state y secciones intactos.
  Repetir `check-proposal` + gate.
- **CIERRE — REPORT.** `build-run-summary --page-root <abs> --gate-pass=<bool>`; verificar
  con `check-run-summary`; acotar con `prune-runs`.

## Run commands (entry)

```
# FASE 1
ts-node tools/01-locate-input/check-input.ts --html <p> --module-root <abs> \
  --design-system <abs> --page <kebab> [--api-sdk <abs>]
ts-node how-to/cross-cutting/how-to-html-to-page/tools/analyze-html.ts <same anchors> \
  --protocol=design-first|business-logic-first
#   …o, para una página Angular ya construida (existing-page):
ts-node how-to/cross-cutting/how-to-html-to-page/tools/analyze-source.ts \
  --page-file <abs .page.ts> --module-root <abs> --design-system <abs> --page <kebab>
ts-node tools/02-audit-proposal/check-proposal.ts <moduleRoot>/pages/<page>
# FASE 2
ts-node how-to/cross-cutting/how-to-html-to-page/tools/build-html-page.ts <same anchors> --action=create
#   existing-page (fase 2): reemite el markup preservado y valida que nada se pierde
ts-node how-to/cross-cutting/how-to-html-to-page/tools/build-html-page.ts \
  --html <pageRoot>/docs/source/template.extracted.html <same anchors> \
  --protocol=existing-page --action=fix
ts-node tools/05-audit-normalize/check-normalize.ts <moduleRoot>/pages/<page>
# FASE 3 (manual) — gate que aprueba el diseño
ts-node tools/03-run-gate/run-html-to-page.ts --page-root <moduleRoot>/pages/<page>
# FASE 4 — data real
#   business/data/<page>.data.service.ts → useMock=false + endpoint api-sdk
```

## Definition of done

en: conversion PASS only when the proposal is clean (protocol included), the page is built,
the delegated gate reports ÁREA A + ÁREA B `PASS — FAILs=0, WARNs=0` (the design approval of
FASE 3), the FASE 4 wiring is done when real data is required, and a dated run snapshot exists.

| es: PASS solo si propuesta limpia (protocolo incluido) + página construida + gate A+B 0/0
(aprobación de diseño de la FASE 3) + cableado de la FASE 4 cuando hay data real + snapshot fechado.

## Verified by

`ts-node` smoke of every tool/builder on the fixture in `fixtures/` (HTML→página→gate A+B PASS).

---

akuri-oma · technologies/angular/angular-akuri-html-to-page · conversión HTML→página OMA

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
