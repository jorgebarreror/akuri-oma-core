---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the REAL api-sdk generation for `akuri-front` (orval from the akuri-back OpenAPI).
---

# Proposer — how-to-populate-api-sdk (engineering)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the REAL api-sdk generation for `akuri-front` (orval from the akuri-back OpenAPI).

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

WRITE INFO: Your job: PROPOSE the REAL api-sdk generation for `akuri-front` (orval from the akuri-back OpenAPI).
You are the PROBABILISTIC proposer; the co-located `deterministic/build.py` GUARANTEES after you
(backend probe → orval run → generated client).

## what to propose
- Running `orval` from the existing `orval.config.ts` (created by `how-to-create-api-sdk`).
- Generated typed client under `src/shared/api-sdk/generated/` (never hand-edited).
- Ensuring orval devDep (^8), matching the backend/orval L3 tech-stack.

## conditions of entry you must honor
- The api-sdk SKELETON exists (`orval.config.ts` + `index.ts`). If not → do NOT propose; report
  that how-to-create-api-sdk must run first.
- akuri-back is RUNNING and the OpenAPI JSON is reachable; unreachable → report
  BACKEND-UNREACHABLE, do NOT generate.
- The api-sdk is the ONLY backend contact (api-sdk-only-contact rule); the generated client is
  whitelisted (canonical-files).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
