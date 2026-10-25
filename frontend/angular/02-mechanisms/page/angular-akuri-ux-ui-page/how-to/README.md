---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Recipes of the UX/UI-evaluation (Stage 2) toolset. Each how-to folder
---

# how-to — angular-akuri-ux-ui-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Recipes of the UX/UI-evaluation (Stage 2) toolset. Each how-to folder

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

WRITE INFO: en: Recipes of the UX/UI-evaluation (Stage 2) toolset. Each how-to folder
contains a guide (`.md`) and, where a deterministic builder makes sense, a
`tools/build-*.ts`.

| es: recetas de evaluación de UX/UI (etapa 2).

## How-tos

| Folder | Guide | Builder |
|---|---|---|
| docs/how-to-report | snapshot + summary de un run de UX/UI (Stage 2) | build-uxui-summary.ts |

## Relationship with the audit toolchain

en: the builders REPORT the artifacts that the `tools/` checkers AUDIT:
`build-uxui-summary` → `00-summary.md` from stages.json (Stage-1 + Stage-2
verdict). Stage-2 is never PASS without the Stage-1 gate.

es: los builders REPORTAN lo que los checkers AUDITAN.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
