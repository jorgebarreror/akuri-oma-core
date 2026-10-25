---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic builders (`--action create|audit|fix`) + shared libs for the HTML→OMA
---

# how-to — angular-akuri-html-to-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Deterministic builders (`--action create|audit|fix`) + shared libs for the HTML→OMA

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

WRITE INFO: en: Deterministic builders (`--action create|audit|fix`) + shared libs for the HTML→OMA
page conversion. Recipes live next to their builders.

| es: Builders deterministas + libs compartidas para la conversión HTML→OMA.

| how-to | doc | builders |
|---|---|---|
| `cross-cutting/how-to-html-to-page` | `…/how-to-html-to-page.md` | `analyze-html.ts`, `build-html-page.ts` |
| `docs/how-to-report-run` | `…/how-to-report-run.md` | `build-run-summary.ts` |

Libs: `lib/tsgen.ts` (helpers), `lib/analyze.ts` (HTML→plan).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
