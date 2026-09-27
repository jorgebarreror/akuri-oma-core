---
file: crud-workflow-sets.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CRUD_WORKFLOW_SETS
summary: A principal entity's use-cases are organized in TWO distinct sets, each in its OWN folder. — MUST
category: crud-workflow-sets
scope: the crud-workflow-sets specification
---

# Rule — crud-workflow-sets

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A principal entity's use-cases are organized in TWO distinct sets, each in its OWN folder. — MUST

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/rules/crud-workflow-sets/crud-workflow-sets.md
> Level: L4 (per-technology) · Gate: structure-checker + connection-checker · Kind: rule (invariant)

A principal entity's use-cases are organized in TWO distinct sets, each in its OWN folder. — MUST

- CRUD set in `application/use-cases/core/<entity>/`: create, find-all, find-by-id, update, delete.
- Workflow set in `application/use-cases/lifecycle/<entity>/`: soft-delete, archive, restore,
  suspend, purge (the lifecycle/recordStatus operations).
- One action = one file = one `execute()`. `core/` and `lifecycle/` are ALWAYS separate; a CRUD
  action never lives in the lifecycle folder and vice-versa. — MUST
- The lifecycle use-cases extend the shared `BaseLifecycleUseCase<TEntity>` when they are the
  standard five (eliminating near-identical files); a workflow with additional business transitions
  is added in the entity's `subdomain/` folder, not mixed into lifecycle. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
