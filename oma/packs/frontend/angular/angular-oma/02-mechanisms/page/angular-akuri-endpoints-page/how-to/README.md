---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Recipes of the endpoint-evaluation (Stage 1) toolset. Each how-to folder
---

# how-to — angular-akuri-endpoints-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Recipes of the endpoint-evaluation (Stage 1) toolset. Each how-to folder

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

WRITE INFO: en: Recipes of the endpoint-evaluation (Stage 1) toolset. Each how-to folder
contains a guide (`.md`) and, where a deterministic builder makes sense, a
`tools/build-*.ts`.

| es: Recetas de evaluación de endpoints (Etapa 1).

## How-tos

| Folder | Guide | Builder |
|---|---|---|
| docs/how-to-report | snapshot + summary de un run de endpoints (Stage 1) | build-endpoint-summary.ts |

## Relationship with the audit toolchain

en: The builders CREATE/FIX/REPORT the artifacts that the `tools/` checkers
AUDIT:

- build-endpoint-summary → 00-summary.md of a run from stages.json (ÁREA A +
  ÁREA B verdict); gate-stage1.json consumed by Stage 2 (`angular-akuri-ux-ui-page`).

es: los builders REPORTAN lo que los checkers AUDITAN.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
