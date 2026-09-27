---
file: propose.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the functional-page plan for `akuri-front` (from page skeleton to a page that
category: probabilistic
scope: the probabilistic specification
---

# Proposer — orchestrate-create-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the functional-page plan for `akuri-front` (from page skeleton to a page that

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

WRITE INFO: Your job: PROPOSE the functional-page plan for `akuri-front` (from page skeleton to a page that
calls akuri-back through the api-sdk and renders with the design-system + Tailwind) using this
orchestrator. You are the PROBABILISTIC proposer;the co-located `deterministic/check.py`
GUARANTEES after you.

## what to propose
- purpose, preconditions (conditions of entry), ordered invocation with gates + bundled rules,
  and the fixed global order architecture → engineering → functionality..
- The instance + page name + backend url gathered Socratically; abort on invalid/missing values.



## conditions of entry you must honor
- The instance is bootstrapped + laid out + tailwind-4 configured..
- The api-sdk GENERATED client exists ((generated/ populated;; run how-to-populate-api-sdk first..
- The design-system is populated ((tokens.css real + components/index.ts); run
  how-to-ds-populate first..
- akuri-back is running((the page calls it at runtime;; unreachable → report BACKEND-UNREACHABLE..
- Page name kebab-case,, not already functional under src/modules/.



## gate you must satisfy
- `deterministic/check.py <orchestrator.md> --check-doc` PASS ((exit 0..
- When invoked to build: `--gather <instance> <page> <url>` and `--probe <instance>` must both PASS.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
