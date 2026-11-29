---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic mechanism to EVALUATE THE UX/UI OF AN ANGULAR PAGE —
---

# angular-akuri-ux-ui-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Deterministic mechanism to EVALUATE THE UX/UI OF AN ANGULAR PAGE —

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

WRITE INFO: en: Deterministic mechanism to EVALUATE THE UX/UI OF AN ANGULAR PAGE —
**Stage 2** of the two-stage page-evaluation pipeline. Drives the REAL page
(browser) only after the Stage-1 endpoint evaluation (`angular-akuri-endpoints-
page`) gate is PASS — never open a page whose backend isn’t healthy.

| es: mecanismo determinista para EVALUAR LA UX/UI de una página Angular —
**Etapa 2**. Abre la página real solo tras el gate de la Etapa 1 (endpoints).

## Roles

- **Orchestrator**: `angular-akuri-ux-ui-page.md` — 6 STEPS, anchors agents.
- **Tools**: `tools/` — deterministic ts-node checkers, EXIT 0/1/2, resolved via
  `tools/barrel.yaml`. ÁREA A (structure) + ÁREA B (functional Stage-2).
  - **HARD ENTRY**: `01-locate-page/check-stage1-gate` — Stage-2 ABORT unless
    `docs/reports/gate-stage1.json` is PASS.
- **how-to/**: recipe to report a run + `build-uxui-summary.ts`.

## Two-stage pipeline (page)

| Stage | Mechanism | Target | Gate |
|---|---|---|---|
| 1 — Endpoints | `angular-akuri-endpoints-page` | backend/swagger, no UI | gate-stage1.json |
| 2 — UX/UI | `angular-akuri-ux-ui-page` | real page (browser) | both gates PASS |

## Reporting location

en: reports in `docs/reports/report-<ts>/`, different folder than structural
audits `docs/audits/` — dated snapshots, pruned to the last 3.

| es: reportes en `docs/reports/report-<ts>/`, carpeta diferenciada de los
audits estructurales `docs/audits/`.

## Run flow (summary)

1. STEP 01 locate page + **HARD ENTRY**: Stage-1 gate check (ABORT if not PASS).
2. STEP 02 ÁREA A — UX/UI structure gate (structure + no-double-write).
3. STEP 03 ÁREA B — run-uxui + check-stage2-result (writes gate-stage2.json).
4. STEP 04 final gate (HARD ENTRY again + both areas).
5. STEP 05 REPORT: snapshot + summary + prune.
6. STEP 06 run-ng-build (non-blocking).

## Verify

en: a page’s UX/UI is declared PASS only when BOTH gates are PASS, structure is
clean, and a dated report exists under `docs/reports/report-<ts>/`.

| es: la UX/UI de una página se declara PASS solo cuando ambos gates pasan.

## Verified by

`tsc -p tools/tsconfig.json` build + `ts-node` smoke of every tool on a fixture
page; gate regression covering HARD ENTRY, a clean page, a `confirm-password`
FAIL and a missing-spec ABORT.

---

akuri-oma · technologies/angular/angular-akuri-ux-ui-page

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
