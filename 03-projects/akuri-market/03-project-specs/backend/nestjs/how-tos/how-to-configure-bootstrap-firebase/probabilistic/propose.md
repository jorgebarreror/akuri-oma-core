---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Probabilistic proposal for the bootstrap configuration piece.
---

# Propose — how-to-configure-bootstrap-firebase

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Probabilistic proposal for the bootstrap configuration piece.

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

WRITE INFO: Probabilistic proposal for the bootstrap configuration piece.

## Problem
The NestJS `main.ts` bootstrap accumulates a complex, cross-cutting configuration. Without a
deterministic how-to, each instance hand-writes it differently and drifts from `akuri-market-backend`.

## Proposed construction
A deterministic how-to (build.py) that, given `--instance`, idempotently writes this ONE piece into
`src/main.ts` (and supporting files), matching the real `akuri-market-backend` pattern.

## Rules that govern
- rule `canonical-files` (bootstrap lives in a canonical file; the how-to is idempotent, non-destructive).
- rule `bilingual-swagger` (Swagger texts carry en + es).
- P03-SECURITY (no service-account JSON in source; credentials from env only).

## Gate
Deterministic `deterministic/check.py` (form) + a behavior gate on boot.

## Boundaries
Each how-to is ONE piece; the `orchestrate-bootstrap-nestjs` orchestrator composes them in order.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
