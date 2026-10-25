---
file: next-akuri-html-to-page.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_HTML_TO_PAGE
summary: >-
  en: Convert an approved HTML page into an Akuri-OMA Next.js page — the
  deterministic flow (ingest · analyze · proposal · build · gate).
---

# next-akuri-html-to-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: take an approved HTML (Phase-2 look & feel) and produce an Akuri-OMA
Next.js page. Order invariant: CONVERT faithfully first, MODIFY after.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONVERT_THEN_MODIFY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-FLOW

WRITE INFO: S1 ingest: the origin HTML lives at `docs/originals/index.html`.

WRITE INFO: S2 analyze: map the HTML to the OMA model (sections, DS binding, data).

WRITE INFO: S3 propose: write `docs/proposal/integration.plan.json` with the sections.

WRITE INFO: S4 build: scaffold the page (`page.tsx` + `sections/` + logic).

WRITE INFO: S5 gate: run the page mechanism (`next-akuri-oma-page`).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

INVOKE --tool=run-html-to-page --page-root=${page-root}

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
