---
file: propose.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the bootstrap plan for a new working Angular workspace (`akuri-front`) in A3
category: probabilistic
scope: the probabilistic specification
---

# Proposer — orchestrate-create-angular-instance

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the bootstrap plan for a new working Angular workspace (`akuri-front`) in A3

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

WRITE INFO: Your job: PROPOSE the bootstrap plan for a new working Angular workspace (`akuri-front`) in A3
using this orchestrator. You are the PROBABILISTIC proposer; the co-located
`deterministic/check.py` GUARANTEES after you — and, when invoked, VERIFIES the Angular CLI is
actually present and validates the gathered conditions of entry.

## what to propose
- purpose, preconditions (conditions of entry), ordered invocation with gates + bundled rules,
  and the fixed global order architecture → engineering → functionality.
- The CLI-verification contract is part of the preconditions: the check asserts an Angular CLI
  resolves before any scaffold step runs.
- The Socratic negotiation: ask instance name (`akuri-front`), style (`css` only), backend
  OpenAPI base URL (`http://localhost:3000/api-json`), target root (monorepo root). Abort on
  invalid/missing values.

## conditions of entry you must honor
- An Angular CLI is present (global / repo-local / npx --no-install). If absent, DO NOT propose
  to scaffold — report CLI-MISSING and suggest `npm i -D @angular/cli`.
- Target monorepo exists · `akuri-front/` not already bootstrapped · node + a package manager
  present · akuri-back reachable at the OpenAPI URL (for the api-sdk step) · scope agreed.

## gate you must satisfy
- `deterministic/check.py <orchestrator.md> --check-doc` PASS (exit 0) for the document.
- When invoked to build: `deterministic/check.py <orchestrator.md>` (live CLI probe) and
  `deterministic/check.py <orchestrator.md> --gather <name> <style> <url>` (sufficiency test)
  must both PASS.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
