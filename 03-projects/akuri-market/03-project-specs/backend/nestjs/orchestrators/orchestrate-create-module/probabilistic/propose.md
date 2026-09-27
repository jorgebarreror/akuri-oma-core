---
file: propose.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the scaffold+populate plan for a single OMA NestJS module (A3) using this
category: probabilistic
scope: the probabilistic specification
---

# Proposer — orchestrate-create-module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the scaffold+populate plan for a single OMA NestJS module (A3) using this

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

WRITE INFO: Your job: PROPOSE the scaffold+populate plan for a single OMA NestJS module (A3) using this
orchestrator. You are the PROBABILISTIC proposer; the co-located `deterministic/check.py`
GUARANTEES after you — and, when invoked, verifies the INSTANCE + MODULE NAME inequívocamente,
the supradomain, idempotence, and the CLI.

## the two required identities (assert these first, never skip)
- **`--instance`** — which NestJS instance (A3) gets the module. MUST resolve to a real, bootable
  path. Known: `akuri-back` (sandbox) / `akuri-market-backend`. An unknown/absent instance → FAIL.
- **`--module-name`** — the kebab-case module name. MUST be kebab and NOT already exist at
  `src/modules/<supradomain>/<name>/`. Non-kebab / existing → FAIL.

## what to propose
- purpose, preconditions, ordered invocation with gates + bundled rules, and the fixed global gate
  order architecture → engineering → functionality.
- Both how-tos: how-to-create-module (scaffold skeleton) then how-to-create-entity + endpoint
  chain when the mode is with-principal-entity.

## conditions of entry you must honor
- Instance resolves to a bootable A3 path (exists + src/main.ts). Module name kebab + not present.
- Nest CLI resolves. Supradomain is ONE of the 9. Scope maps to a declared feature.

## gate you must satisfy
- `deterministic/check.py <orchestrator.md> --instance <name> --module-name <kebab>
  [--supradomain <g>]` PASS (exit 0).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
