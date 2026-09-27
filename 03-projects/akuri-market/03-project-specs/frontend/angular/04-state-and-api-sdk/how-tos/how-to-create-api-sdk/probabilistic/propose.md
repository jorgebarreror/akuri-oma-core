---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the api-sdk SKELETON for `akuri-front`. You are the PROBABILISTIC proposer; the
---

# Proposer — how-to-create-api-sdk (architecture)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the api-sdk SKELETON for `akuri-front`. You are the PROBABILISTIC proposer; the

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

WRITE INFO: Your job: PROPOSE the api-sdk SKELETON for `akuri-front`. You are the PROBABILISTIC proposer; the
co-located `deterministic/build.py` GUARANTEES after you (idempotent skeleton creation).

## what to propose
- `orval.config.ts` at `src/shared/api-sdk/` declaring input
  `http://localhost:3000/api-json` (akuri-back OpenAPI JSON) and output `./generated`.
- `generated/.gitkeep` placeholder + `index.ts` barrel stub.
- This is PHASE A (architecture) ONLY: do NOT run orval, do NOT probe the backend, do NOT install
  deps here.

## conditions of entry you must honor
- A bootstrapped + laid-out workspace exists (`src/shared/api-sdk/` present). If not → do NOT
  propose.
- The api-sdk is the ONLY backend contact (api-sdk-only-contact rule); the generated client will
  be whitelisted (canonical-files), never hand-edited.
- The real generation is the ENGINEERING of `how-to-populate-api-sdk` (skeleton-vs-population rule).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
