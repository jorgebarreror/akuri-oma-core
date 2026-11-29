---
file: how-to-specify-page.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_SPECIFY_PAGE_STEPS
summary: >-
  en: Step-by-step recipe (S1–S8) to write a COMPLETE page-spec for an Angular
  page and validate it with the deterministic checker.
---

# How-to: specify a page — steps

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: the runnable recipe that produces a page-spec from the product analysis
and validates it before the page is built.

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

WRITE INFO: en: S1 anchor · S2 classify · S3 structure · S4 logic · S5 lifecycle ·
S6 requests/models/errors · S7 descriptor + `@akuri-page` · S8 validate.

### SECTION 02-STEPS

WRITE INFO: STEP S1 — scaffold the spec with
`INVOKE --tool python3 how-to-specify-page/tools/build-page-spec.py --out <page>.spec.yaml --id <id> --name <name> --route <route> --surface <surface> --module <module> --type <type>`.

WRITE INFO: STEP S2 — declare `classification.viewLevel` (VL1..VL4) and `classification.functionLevel` (FL0..FL4).

WRITE INFO: STEP S3 — declare `structure` (spine, containers, sections, fields).

WRITE INFO: STEP S4 — declare `logic` (data port, mock, models, components, formValidation).

WRITE INFO: STEP S5 — declare `lifecycle` (load, M1..M4, snapshot, onExit) and `behavior`.

WRITE INFO: STEP S6 — declare `requests`, `models` and `errors`.

WRITE INFO: STEP S7 — copy the values into `descriptor` (`pageMetadata.set`) and `architectural_block` (`@akuri-page`).

WRITE INFO: STEP S8 — validate: `INVOKE --tool python3 ../../tools/check-page-spec.py --path <page>.spec.yaml`;
PASS only when the gate reports 0 FAIL.

## Definition of done

WRITE RULE: the page-spec passes `check-page-spec.py` and the rule `page-spec-declared`, and every
field the descriptor needs is declared (none inferred). — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
