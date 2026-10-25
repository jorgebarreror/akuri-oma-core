---
file: how-to-report.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_REPORT
summary: >-
  en: Canonical recipe to REPORT a Stage-2 UX/UI-evaluation run from its collected
---

# How-to: report a Ux/Ui evaluation (Stage 2)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Canonical recipe to REPORT a Stage-2 UX/UI-evaluation run from its collected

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

WRITE INFO: en: Canonical recipe to REPORT a Stage-2 UX/UI-evaluation run from its collected
results. Each run produces a dated snapshot under `docs/reports/`.

| es: receta canónica para REPORTAR un run de evaluación de UX/UI (etapa 2).

## Prereqs

- `docs/reports/gate-stage1.json` passes (`angular-akuri-endpoints-page`).
- `docs/reports/latest-stage2.json` written (by `run-uxui` + `check-stage2-result`).

## Steps

1. Write `docs/reports/latest-stage2.json` (from STEP 03).
2. Run `check-stage2-result` → writes `gate-stage2.json` (PASS if 0 FAIL).
3. Build the immutable `00-summary.md`:
   `ts-node how-to/docs/how-to-report/tools/build-uxui-summary.ts <pageRoot>`.
4. Verify with `check-audit-summary`; then `prune-reports --max 3`.
5. (Entry agent) verify `docs/reports/00-summary.md` content against the
   `gate-stage2.json` verdict before declaring Stage-2 done.

## Output (in `<pageRoot>/docs/reports/report-<ts>/`)

```text
report-<ts>/
  00-summary.md        <- immutable, rendered by build-uxui-summary.ts
  stages.json          <- source of truth (ÁREA A + ÁREA B verdict)
  gate-stage2.json     <- Stage-2 gate marker (readback)
  latest-stage2.json   <- ephemeral working file (built pre-snapshot)
  evidence/            <- browser traces/screenshots (agent harness)
```

## Builder

`tools/build-uxui-summary.ts` — deterministic. Reads `stages.json` and renders
`00-summary.md`; a run counts as PASS only when both stages PASS and the Stage-1
gate available. `--dry-run` prints to stdout instead of writing.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
