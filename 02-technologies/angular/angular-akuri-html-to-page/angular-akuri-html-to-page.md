---
file: angular-akuri-html-to-page.md
doc-type: ORCHESTRATOR
level: L3
area: A2
position: 1
title: CONVERT_HTML_TO_AKURI_OMA_PAGE
summary: Orchestrated conversion of an HTML/CSS/JS page into a canonical Akuri-OMA
  Angular page (proposal + build), using the design system and mock data switchable
  to the api-sdk. The page verdict is delegated to angular-akuri-oma-page (A+B).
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

es: Mecanismo determinista que ingiere una página **HTML/CSS/JS** y produce (1) una
**propuesta** (plan de integración HTML→OMA) y (2) la **página Angular canónica**.
Data mock local conmutable al **api-sdk**; vocabulario del **design system**; veredicto
delegado a `angular-akuri-oma-page` (ÁREA A + ÁREA B).

## Scope

| Input | Anchor (user-supplied) | Output | Verdict |
|---|---|---|---|
| `html + css + js` | módulo destino · design system · api-sdk | página OMA canónica + propuesta | `angular-akuri-oma-page` A+B |

## Anatomy

- **Orchestrator**: this file — 6 STEPS; every STEP invokes a deterministic tool/builder.
- **Tools** (`tools/`, `#!/usr/bin/env ts-node`, EXIT `0=PASS,1=FAIL,2=usage`, `barrel.yaml`):
  - `01-locate-input/check-input` (**HARD ENTRY**: HTML + módulo + DS + api-sdk).
  - `02-audit-proposal/check-proposal` (plan = contrato).
  - `03-run-gate/run-html-to-page` (delega el gate A+B del mecanismo hermano).
  - `04-report/check-run-summary`, `04-report/prune-runs`.
- **Builders / how-to**: `how-to/cross-cutting/how-to-html-to-page` (`analyze-html.ts`,
  `build-html-page.ts`, `--action create|audit|fix`) + `how-to/docs/how-to-report-run`.
- **Libs**: `how-to/lib/analyze.ts` (HTML→plan), `how-to/lib/tsgen.ts`.

## STEPS

- **STEP 01 — INGEST (HARD ENTRY).** `check-input --html <p> --module-root <abs>
  --design-system <abs> --api-sdk <abs> --page <kebab>`. Si falta un ancla → ABORT.
- **STEP 02 — ANALYZE + PROPOSAL.** `analyze-html …` → `docs/proposal/integration.plan.json`
  + `proposal.md` (secciones, mapeo ds-*, modelos, i18n, origen de data).
- **STEP 03 — CHECK PROPOSAL.** `check-proposal <pageRoot>` (0 FAIL). El plan es el contrato.
- **STEP 04 — BUILD.** `build-html-page … --action=create|audit|fix`; genera orquestador,
  integrator (cadena `ds-container page→container→row→section`), secciones, business
  (mock⇄api-sdk), i18n, docs y wire de rutas.
- **STEP 05 — GATE.** `run-html-to-page --page-root <abs>` delega en `angular-akuri-oma-page`
  (`--domain=both`). PASS solo con 0 FAIL / 0 WARN en ambas áreas.
- **STEP 06 — REPORT.** `build-run-summary --page-root <abs> --gate-pass=<bool>`; verificar
  con `check-run-summary`; acotar con `prune-runs`.

## Run commands (entry)

```
ts-node tools/01-locate-input/check-input.ts --html <p> --module-root <abs> \
  --design-system <abs> --api-sdk <abs> --page <kebab>
ts-node how-to/cross-cutting/how-to-html-to-page/tools/analyze-html.ts <same anchors>
ts-node how-to/cross-cutting/how-to-html-to-page/tools/build-html-page.ts <same anchors> --action=create
ts-node tools/03-run-gate/run-html-to-page.ts --page-root <moduleRoot>/pages/<page>
```

## Definition of done

en: conversion PASS only when the proposal is clean, the page is built, and the delegated
gate reports ÁREA A + ÁREA B `PASS — FAILs=0, WARNs=0`, with a dated run snapshot.

| es: PASS solo si propuesta limpia + página construida + gate A+B 0/0 + snapshot fechado.

## Verified by

`ts-node` smoke of every tool/builder on the fixture in `fixtures/` (HTML→página→gate A+B PASS).

---

akuri-oma · technologies/angular/angular-akuri-html-to-page · conversión HTML→página OMA

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
