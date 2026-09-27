---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: You are the PROBABILISTIC proposer. `deterministic/build-crud.py` / `build-workflow.py`
---

# Proposer — how-to-create-use-cases (probabilistic description)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: You are the PROBABILISTIC proposer. `deterministic/build-crud.py` / `build-workflow.py`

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

WRITE INFO: You are the PROBABILISTIC proposer. `deterministic/build-crud.py` / `build-workflow.py`
GUARANTEE construction (L1 rule 9). Describe what to build so the builders are unambiguous.

## what is constructed
The TWO use-case families of a principal entity, each in its own folder:
- CRUD set `application/use-cases/core/<entity>/`: create, find-all, find-by-id, update, delete.
- Workflow set `application/use-cases/lifecycle/<entity>/`: soft-delete, archive, restore, suspend, purge.
One action = one file = one `execute()`.

## architecture — folders and files
```
core/<entity>/<entity>.{create,find-all,find-by-id,update,delete}.use-case.ts
lifecycle/<entity>/<entity>.{soft-delete,archive,restore,suspend,purge}.use-case.ts
```
MASTER-DETAIL: repeat for the detail entity (`core/<detail>/`, `lifecycle/<detail>/`).

## engineering — how it connects
- CRUD: injects the repository port (`@Inject(PORT)`) + `EventEmitter2`; uses the entity
  factory/`updateFields`; the controller only delegates here (zero-entities).
- Workflow: each extends the shared `BaseLifecycleUseCase<TEntity>` (cross-module,
  `@/core/shared/...`) which enforces record-status preconditions before soft-delete/archive/
  restore/suspend/purge.
- No HTTP, no DTO inside the use-case; DTO mapping is at the controller boundary.

## entry conditions (preconditions)
Module + entity exist; repository port declared; the two `application/use-cases/{core,lifecycle}/`
folders exist; no duplicate use-case files.

## gate you must satisfy
- `build-crud.py` and `build-workflow.py` exit 0 and produce both sets.
- Co-located `deterministic/check.py` (form gate) passes.
- Naming one-action-per-file; connection-checker (ports injected) passes at a later step.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
