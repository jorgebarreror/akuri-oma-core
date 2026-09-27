---
file: propose.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE
summary: You are the PROBABILISTIC proposer / Socratic orchestrator. `deterministic/check.py`
category: probabilistic
scope: the probabilistic specification
---

# Proposer — orchestrate-create-principal-entity (probabilistic)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: You are the PROBABILISTIC proposer / Socratic orchestrator. `deterministic/check.py`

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

WRITE INFO: You are the PROBABILISTIC proposer / Socratic orchestrator. `deterministic/check.py`
GUARANTEES the result (L1 rule 9). Your job: run the pipeline, following each how-to's
deterministic builder, and verify the result with the orchestrator's check.

## Socratic negotiation — ASK, don't assume
Before building, solicit the conditions of entry and accept ONLY valid options:
`--instance` (real bootable A3 path), `--supradomain` (one of 9), `--module-name` (kebab + new),
`--entity` (required), `--detail` + `--detail-fk` (only together, for MASTER-DETAIL). If any is
missing/invalid/duplicate → ABORT; never invent an input. Test sufficiency by running the
checker with those flags.

## pipeline (each step = a how-to; run its deterministic builder then its gate)
1. `how-to-create-module` build.py → module skeleton (+ `--verify`).
2. `how-to-create-entity` build.py → entity (+ `--detail --detail-fk` if master-detail).
3. `how-to-create-use-cases` build-crud.py + build-workflow.py → the TWO sets
   (core CRUD + lifecycle workflow), master + detail.
4. `how-to-create-domain-errors` build.py → errors + bilingual catalog.
5. `how-to-create-ports-adapters` → ports + adapter (Symbol token).
6. `how-to-create-endpoint` build.py → thin controller + DTOs + bilingual swagger (nested detail).
7. `how-to-create-test` build.py → both test sets.
8. Wire module + `nest build` + boot probe.
9. `how-to-document-module` + record in `02-instance-pool`.

Global gate order fixed: **architecture → engineering → functionality**. Build+boot + passing
tests IS the functionality gate.

## gate you must satisfy
- `deterministic/check.py <orchestrator.md>` PASS (form + Socratic present).
- `deterministic/check.py --verify --module-dir <abs> --entity <N> [--detail <D> --detail-fk <fk>]`
  → VERIFY-OK (the principal entity is COMPLETE: entity + both use-case sets + errors + swagger +
  tests). Any missing element → reconstruct it, do not declare done.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
