---
file: how-to-populate-api-sdk.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_POPULATE_API_SDK
summary: Produce the actual callable, typed client of akuri-back so pages can consume it. Regenerating is
---

# How-To — Populate Api-SDK (engineering: generate the orval client)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce the actual callable, typed client of akuri-back so pages can consume it. Regenerating is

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

WRITE INFO: > File: 03-project-specs/frontend/angular/04-state-and-api-sdk/how-tos/how-to-populate-api-sdk/how-to-populate-api-sdk.md
> Constructs: the REAL typed api-sdk client — runs `orval` from the `orval.config.ts` (created by
> `how-to-create-api-sdk`) into `src/shared/api-sdk/generated/`. PHASE B ONLY (engineering): the
> skeleton (config + placeholder) already exists from the base how-to.
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: the ENGINEERING step of the api-sdk element. Runs after `how-to-create-api-sdk`.

## purpose
Produce the actual callable, typed client of akuri-back so pages can consume it. Regenerating is
idempotent and safe whenever the akuri-back contract changes.

## architecture (what to build — the engineering)
```
src/shared/api-sdk/
  orval.config.ts       # (pre-existing skeleton) input/output wiring
  generated/            # orval OUTPUT: services, schemas, hooks (typed, hand-NOT-edited)
  index.ts              # barrel re-exporting ./generated (already wired)
```

## engineering (how it connects — at this level)
- Prerequisite: `orval.config.ts` + `index.ts` exist (from how-to-create-api-sdk). — MUST
- akuri-back is RUNNING and its OpenAPI JSON is reachable at the `--url` INPUT (the orchestrator
  asks where it lives — never defaulted); unreachable → FAIL `BACKEND-UNREACHABLE`. — MUST
- `orval` (^8) devDep is installed (matches the backend/orval L3 tech-stack). — MUST
- The generated client is whitelisted (canonical-files): never hand-edited; regenerate instead. — MUST
- The SDK remains the ONLY backend contact (api-sdk-only-contact rule). — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- The api-sdk SKELETON exists (`src/shared/api-sdk/orval.config.ts` + `index.ts` present). — MUST
- `--url` (input, REQUIRED) is reachable; `--offline` skips the probe. — MUST
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell> --url <openapi-json>`.
   It probes the backend, ensures `orval` devDep, runs `orval` (idempotent) into `generated/`.
2. Verify: `generated/` populated with typed client; barrel re-export compiles.
3. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies skeleton + backend reachability, never guesses).
- `npm run build` RC=0 (generated client compiles).
- Behavior-gate (a page calling akuri-back) belongs to `how-to-populate-page`.

## how it is invoked (orchestrator role)
This is the ENGINEERING step of the api-sdk element; invoked by `orchestrate-create-<element>`
(Phase B) or directly after the base skeleton.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
