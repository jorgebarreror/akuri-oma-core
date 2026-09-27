---
file: propose.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE
summary: Propose an orchestrator that wires ONE existing OMA page to akuri-back end-to-end through the
category: probabilistic
scope: the probabilistic specification
---

# Proposer — orchestrate-connect-page-to-backend

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose an orchestrator that wires ONE existing OMA page to akuri-back end-to-end through the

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

WRITE INFO: Propose an orchestrator that wires ONE existing OMA page to akuri-back end-to-end through the
generated api-sdk: data service (sole sdk contact) → state service (lifecycle) → sections
(render + write), assembling the CRUD use-case set (read-all/read-one/create/update/delete) mapped
onto the page lifecycle (primary load, secondary load, refresh, submit). It is the composite action
that proves a page lives against real akuri-back.

## What it assembles
1. Verify instance + page skeleton + api-sdk present (structure probe).
2. `how-to-connect-data-service` — data service: inject controller, separate list/getById/create,
   isMock switch.
3. `how-to-connect-state-service` — state service: primary load on init, shared transition,
   submit path.
4. `how-to-post-to-backend` — dumb section calls state submit; feedback from signals.
5. `npm run build` + boot probe.

## Bundled rules per step
- api-sdk-only-contact, api-sdk-freshness (step 1)
- api-sdk-only-contact, api-sdk-load-post-pattern (step 2)
- api-sdk-state-pattern, api-sdk-load-post-pattern (steps 3, 4)
- behavior boot gate (step 5)

## Socratic (no defaults)
Asks, ABORT exit 1 on invalid/missing: instance (REQUIRED), page (REQUIRED, existing OMA page),
api-sdk controller + list/get/create ops (REQUIRED, must exist in generated client), write
section (REQUIRED). Probe requires --root/--instance/--app-root/page — never assumed.

## Conformance
The orchestrator MUST contain a `> File:` header, purpose, preconditions, ordered invocation,
bundled rules per step, fixed gate order (architecture → engineering → functionality), Socratic
negotiation with abort-on-invalid, and NO placeholders.
Gate: `deterministic/check.py <md> --check-doc` (PASS) + `--gather/--probe` when invoked to build.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
