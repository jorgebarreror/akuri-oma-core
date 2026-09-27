---
file: propose.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the bootstrap plan for a new working NestJS instance (A3) using this
category: probabilistic
scope: the probabilistic specification
---

# Proposer — orchestrate-create-nestjs-instance

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the bootstrap plan for a new working NestJS instance (A3) using this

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

WRITE INFO: Your job: PROPOSE the bootstrap plan for a new working NestJS instance (A3) using this
orchestrator. You are the PROBABILISTIC proposer; the co-located `deterministic/check.py`
GUARANTEES after you — and, when invoked, VERIFIES the Nest CLI is actually present.

## what to propose
- purpose, preconditions (conditions of entry), ordered invocation with gates + bundled rules,
  and the fixed global order architecture → engineering → functionality.
- The CLI-verification contract is part of the preconditions: the check asserts a Nest CLI
  resolves before any scaffold step runs.

## conditions of entry you must honor
- A Nest CLI is present (global / repo-local / npx --no-install). If absent, DO NOT propose to
  scaffold — report CLI-MISSING and suggest `npm i -D @nestjs/cli`.
- Target A3 area exists · not already bootstrapped (no existing src/main.ts) · node + a package
  manager present · scope agreed (instance/supradomain conventions).

## gate you must satisfy
- `deterministic/check.py <orchestrator.md>` PASS (exit 0), which includes the live CLI probe.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
