---
file: how-to-report-run.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_REPORT_RUN
summary: >-
  en: Writes a dated snapshot of an HTML→OMA conversion under
---

# How-to: report a conversion run

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Writes a dated snapshot of an HTML→OMA conversion under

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

WRITE INFO: en: Writes a dated snapshot of an HTML→OMA conversion under
`<pageRoot>/docs/reports/report-<ts>/`, verifies it and keeps the folder bounded.

| es: Escribe un snapshot fechado del run de conversión, lo verifica y acota la carpeta.

## How

```
INVOKE --tool ts-node how-to/docs/how-to-report-run/tools/build-run-summary.ts --page-root <abs> --gate-pass=true
INVOKE --tool ts-node tools/04-report/check-run-summary.ts <abs>
INVOKE --tool ts-node tools/04-report/prune-runs.ts <abs> [--max=3]
WRITE INFO: content
```

`00-summary.md` cubre STEP 01..06. Los runs viejos se archivan en
`_archive/legacy-report-archive/` (nunca se borran).

## Definition of done

- `check-run-summary` exit 0.
- `prune-runs` mantiene ≤3 runs.

| es: finished — reporte fechado y acotado.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
