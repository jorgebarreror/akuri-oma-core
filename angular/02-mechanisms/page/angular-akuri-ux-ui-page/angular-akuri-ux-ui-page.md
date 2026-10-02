---
file: angular-akuri-ux-ui-page.md
doc-type: ORCHESTRATOR
level: L3
area: A2
position: 2
title: EVAL_ANGULAR_AKURI_UX_UI_PAGE
summary: Orchestrated STAGE-2 evaluation of the UX/UI of an Angular page, gated on
  the Stage-1 endpoint evaluation. The real page is NEVER opened unless the
  endpoint functionality is verified healthy.
scope: the angular-akuri-ux-ui-page specification
---

# 🧪 EVAL_ANGULAR_AKURI_UX_UI_PAGE

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Deterministic mechanism to EVALUATE A PAGE’S UX/UI — **Stage 2** of the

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

WRITE INFO: en: Deterministic mechanism to EVALUATE A PAGE’S UX/UI — **Stage 2** of the
two-stage page pipeline. **HARD ENTRY**: the real page is never opened unless
the Stage-1 endpoint evaluation (`angular-akuri-endpoints-page`,
`docs/reports/gate-stage1.json` = PASS) proves the page is correctly wired to
the backend. It makes no sense to test a page whose backend isn’t producing the
expected result.

es: Mecanismo determinista para EVALUAR LA UX/UI de una página — **Etapa 2** del
pipeline en dos etapas. **ENTRADA DURA**: la página real no se abre salvo que la
evaluación de endpoints de la Etapa 1 demuestre que está bien conectada al
backend. No tiene sentido probar una página no conectada o con backend que no
produce el resultado esperado.

## Scope

| Stage | Mechanism | Target | Gate |
|---|---|---|---|
| 1 — Endpoints | `angular-akuri-endpoints-page` | live backend, no UI | `gate-stage1.json` PASS |
| **2 — UX/UI** | **`angular-akuri-ux-ui-page`** | real page (browser) | both stages PASS |

## Anatomy

- **Orchestrator**: this file — procedure of 6 STEPS; every STEP invokes
  deterministic tools under `tools/` and writes collected results into
  `docs/reports/`. Anchors ANALYSIS agents (`file:` frontmatter).
- **Tools**: `tools/` — TypeScript checkers, `#!/usr/bin/env ts-node`,
  EXIT `0=PASS, 1=FAIL, 2=usage`. Resolved by `tools/barrel.yaml`.
  - `01-locate-page/`: `check-locate-page` (page+spec exist) and
    `check-stage1-gate` (**HARD ENTRY** — Stage-2 ABORT unless Stage-1 PASS).
  - `02-audit/` (ÁREA A structure): `check-uxui-structure` (canvas, sections,
    functional states, i18n, a11y) and `check-no-double-write` (forbidden
    `confirm password`, single source of truth for UX text).
  - `03-run/` (ÁREA B functional): `run-uxui` (Stage-1 gate + spec prereqs and
    marks plan for the browser execution) and `check-stage2-result` (writes
    `gate-stage2.json`).
  - `04-run-gate/run-uxui-gate.ts` — final gate (HARD ENTRY + ÁREA A + ÁREA B).
  - `05-report/`: `check-audit-summary`, `prune-reports`.
  - `06-build/run-ng-build` (non-blocking probe).
- **how-to/** — recipe for reporting a Stage-2 run + `build-uxui-summary.ts`.

## Reporting location

en: reports live in `docs/reports/report-<ts>/`, **different folder** from the
structural audits `docs/audits/` (`angular-akuri-oma-page`). Dated snapshots,
pruned to the last 3.

es: los reportes viven en `docs/reports/report-<ts>/`, carpeta diferenciada de
los audits estructurales.

## STEPS

- **STEP 01 — LOCATE & HARD ENTRY.** Run `check-locate-page` and `check-stage1-gate`.
WRITE INFO:   If Stage-1 marker absent/FAIL → **ABORT** (exit 1). (tool: 01-locate-page)
- **STEP 02 — ÁREA A: structure.** Run `check-uxui-structure` and
  `check-no-double-write`. Both must be clean (0 FAIL + 0 WARN) to continue.
  (tool: 02-audit)
- **STEP 03 — ÁREA B: functional Stage-2.** Run `run-uxui --out=docs/reports/latest-stage2.json`
  then `check-stage2-result`. 0 FAIL required. (tool: 03-run)
- **STEP 04 — GATE.** Run `run-uxui-gate` (enforces HARD ENTRY again + both
  areas). PASS only if stage2 gate + structure clean. (tool: 04-run-gate)
- **STEP 05 — REPORT.** Snapshot run into `docs/reports/report-<ts>/` via
  `how-to/docs/how-to-report` builder (`build-uxui-summary.ts`); verify with
  `check-audit-summary`; prune with `prune-reports`. (tool: 05-report)
- **STEP 06 — BUILD probe.** `run-ng-build` (non-blocking). (tool: 06-build)

## Run commands (entry)

- Analysis agent, from the page: reload orchestrator, execute STEPS 01→05 on
  `<pageRoot>`; gate runner: `ts-node tools/04-run-gate/run-uxui-gate.ts <pageRoot>`.
- Deterministic check (single): `ts-node tools/02-audit/check-uxui-structure.ts <pageRoot>`.

## Definition of done

en: Stage-2 can be declared PASS only when BOTH the Stage-1 gate
(`gate-stage1.json`) and the Stage-2 gate (`gate-stage2.json`) report PASS, the
structure area is clean, and a dated report snapshot exists under
`docs/reports/report-<ts>/`.

| es: la Stage-2 solo se declara PASS cuando ambos gates (Stage-1 y Stage-2)
están en PASS, el área de estructura está limpia y existe un snapshot fechado en
`docs/reports/report-<ts>/`.

## Verified by

`tsc -p tools/tsconfig.json` build + `ts-node` smoke of every tool on a fixture
page; gate regression covering the HARD ENTRY (missing/failing Stage-1), a clean
page, a `confirm-password` FAIL and a missing-spec ABORT.

---

akuri-oma · technologies/angular/angular-akuri-ux-ui-page · evaluation de UX/UI (etapa 2)

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
