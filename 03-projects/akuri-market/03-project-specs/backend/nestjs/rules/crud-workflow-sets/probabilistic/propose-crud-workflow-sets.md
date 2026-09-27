---
file: propose-crud-workflow-sets.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_CRUD_WORKFLOW_SETS
summary: A principal entity's use-cases are TWO sets, each in its own folder. Your job: propose how the
category: probabilistic
scope: the probabilistic specification
---

# Proposer — crud-workflow-sets (probabilistic)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A principal entity's use-cases are TWO sets, each in its own folder. Your job: propose how the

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

WRITE INFO: A principal entity's use-cases are TWO sets, each in its own folder. Your job: propose how the
AI splits them.

## what to guarantee
- CRUD set `application/use-cases/core/<entity>/`: create, find-all, find-by-id, update, delete.
- Workflow set `application/use-cases/lifecycle/<entity>/`: soft-delete, archive, restore,
  suspend, purge.
- One action = one file = one `execute()`; core and lifecycle never mix.
- Lifecycle use-cases extend the shared `BaseLifecycleUseCase<TEntity>` for the standard five;
  extra business transitions go in `subdomain/`.

## gate
`deterministic/check-crud-workflow-sets.py <rule.md>` exit 0.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
