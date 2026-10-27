---
file: how-to-report.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_REPORT
summary: >-
  en: Canonical recipe to REPORT a Stage-1 endpoint-evaluation run from its collected
---

# How-to: report an endpoint evaluation (Stage 1)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Canonical recipe to REPORT a Stage-1 endpoint-evaluation run from its collected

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

WRITE INFO: en: Canonical recipe to REPORT a Stage-1 endpoint-evaluation run from its collected
results. Each run produces a dated snapshot under `docs/reports/`; the summary is
rendered and the gate verdict is persisted as `gate-stage1.json`.

| es: Receta canónica para REPORTAR una evaluación de endpoints (Stage 1): snapshot
fechado y resumen con veredicto de gate.

## Context

en: Run snapshot layout (reports live in a DIFFERENT folder than the structural audits
`docs/audits/` — same docs tree, distinct site, as required):

```
docs/reports/
  latest-stage1.json               raw results of the last run-endpoints
  gate-stage1.json                 {"verdict":"PASS|FAIL", total, fails, base}
  report-YYYYMMDD-HHMMSS/
    stages.json                    collected {tool, domain, status, message}
    00-summary.md                  built by build-endpoint-summary
```

es: cada run fechado guarda stages.json y el 00-summary.md generado por el builder.

## How

en: Objective: emit a truthful, bounded endpoint-evaluation report with the two-area
verdict (contract + functional).

| es: Objetivo: emitir un reporte verídico con veredicto por área.

### STEP R1 — Collect results

en: Each STEP appends `{ "tool", "domain": "contract"|"functional", "status":
"PASS|FAIL|WARN", "message" }` into `docs/reports/report-<ts>/stages.json`. Deterministic
tools return EXIT 0=PASS, 1=FAIL, 2=usage.

es: cada STEP añade su resultado a stages.json del run.

### STEP R2 — Render the summary

```
INVOKE --tool node how-to/docs/how-to-report/tools/build-endpoint-summary.ts
WRITE INFO:   --run docs/reports/report-<ts> --page <page> [--areaA PASS|FAIL] [--areaB PASS|FAIL]
```

en: Rendering is deterministic: an area is PASS only when it has ZERO FAIL and ZERO WARN.
The exit code of build-endpoint-summary is the endpoint-evaluation verdict (0=pass, 1=fail).

es: Un área es PASS solo con 0 FAIL y 0 WARN; el exit del builder es el veredicto.

### STEP R3 — Prune old runs

```
INVOKE --tool node tools/dist/05-report/prune-reports.js <page>/docs/reports [--max 3]
WRITE INFO: content
```

en: only the latest 3 snapshots survive; older runs are ARCHIVED under
`_archive/legacy-reports-archive/` (never deleted), keeping docs/reports bounded.

es: solo sobreviven los 3 runs más recientes; los antiguos se archivan (nunca se borran).

### STEP R4 — Emit verdict

```
REPORT: conclusión del gate:
   · run snapshot at docs/reports/report-<ts>/
   · veredicto ÁREA A (contract) + ÁREA B (functional Stage-1)
   · si alguna área = FAIL → la página NO está lista para Stage-2 (UX/UI real).
```

## Definition of done

- CHECK stages.json exists and contains one entry per executed tool (domain set).
- CHECK build-endpoint-summary exit 0 when both areas PASS (1 when any FAIL/WARN).
- CHECK docs/reports contains at most 3 snapshots + archive.
- CHECK gate-stage1.json written for the Stage-2 mechanism.

## Finished

| es: finished — reporte emitido y acotado; Stage-2 bloqueado hasta gate PASS.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
