---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic mechanism to EVALUATE THE ENDPOINT FUNCTIONALITY of an Angular
---

# angular-akuri-endpoints-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Deterministic mechanism to EVALUATE THE ENDPOINT FUNCTIONALITY of an Angular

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

WRITE INFO: en: Deterministic mechanism to EVALUATE THE ENDPOINT FUNCTIONALITY of an Angular
page — **Stage 1** of the two-stage page-evaluation pipeline. Runs against the
live backend / swagger with NO graphical UI, exactly so a broken page is never
opened: if the backend does not produce the expected result at endpoint level,
the run stops and Stage 2 (real page in `angular-akuri-ux-ui-page`) stays
BLOCKED.

| es: Mecanismo determinista para EVALUAR LA FUNCIONALIDAD DE LOS ENDPOINTS de
una página Angular — **Etapa 1** del pipeline de evaluación en dos etapas. Corre
contra el backend/swagger real SIN interfaz gráfica: si la lógica falla a nivel
de endpoints, no se abre la página y la Etapa 2 queda bloqueada.

## Two-stage pipeline (page)

| Stage | Mechanism | Target | When |
|---|---|---|---|
| **1 — Endpoints** | `angular-akuri-endpoints-page` | Live backend / swagger, no UI | first |
| **2 — UX/UI** | `angular-akuri-ux-ui-page` | Real page (browser) | only after Stage-1 gate PASS |

## Roles

- **Orchestrator**: `angular-akuri-endpoints-page.md` — the runnable procedure
  (6 STEPS) that anchors ANALYSIS agents; every STEP invokes deterministic tools
  under `tools/` and COLLECTs results. Gates stream into `docs/reports/`.
- **Evaluation tools**: `tools/` — tiny TypeScript checkers,
  `#!/usr/bin/env ts-node`, EXIT `0=PASS, 1=FAIL, 2=usage/special`. Resolved via
  `tools/barrel.yaml`. Two areas, each with its own gate:
  - **ÁREA A — contract** (`02-audit`): endpoint-contract (canonical method +
    relative path + typed request/response, no `any`) and no-double-write (API
    base declared once, contract not duplicated).
  - **ÁREA B — functional (Stage 1)** (`03-run`): `run-endpoints.ts` issues the
    real HTTP calls against the live base; `check-stage1-result.ts` writes the
    `gate-stage1.json` marker consumed by Stage 2.
  - Plus `01-locate-page`, `04-run-gate` (gate runner), `05-report` (summary +
    prune), `06-build` (ng build probe).
- **Builders / how-tos**: `how-to/` — recipe for reporting a run
  (`build-endpoint-summary.ts`).

## Note on reporting location

en: Reports live in `docs/reports/report-<ts>/` — a DIFFERENT folder than the
structural audits `docs/audits/` of `angular-akuri-oma-page`, as required (same
docs tree, distinct site, dated snapshots, pruned to the last 3).

| es: los reportes viven en `docs/reports/report-<ts>/`, carpeta diferenciada de
los audits estructurales `docs/audits/` del mecanismo de página. Mismo árbol
docs, sitio distinto, snapshots fechados, acotados a los 3 últimos.

## Run flow (summary)

1. **STEP 01** locate page + data-services.
2. **STEP 02** ÁREA A — endpoint contract gate (contract + no-double-write).
3. **STEP 03** ÁREA B — run endpoints against live backend, write gate-stage1.json.
4. **STEP 04** final gate both areas.
5. **STEP 05** REPORT: snapshot `docs/reports/report-<ts>/` + summary + prune.
6. **STEP 06** run-ng-build (non-blocking).

## Verify

en: A page is Stage-2-authorized only when BOTH gates report PASS.

| es: una página queda autorizada para Stage 2 (página real) solo cuando ambos
gates quedan PASS.

## Verified by

`tsc -p tools/tsconfig.json` build + `ts-node` smoke of every tool (EXIT 0/1/2)
on a fixture page; gate regression on contract + functional FAIL cases.

---

en: Akuri-OMA · technologies/angular/angular-akuri-endpoints-page
es: Akuri-OMA · tecnologías/angular/evaluación de endpoints de página.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
