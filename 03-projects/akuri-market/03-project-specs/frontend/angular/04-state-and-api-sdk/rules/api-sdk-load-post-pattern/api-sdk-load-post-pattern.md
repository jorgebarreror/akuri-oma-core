---
file: api-sdk-load-post-pattern.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: API_SDK_LOAD_POST_PATTERN
summary: A page connected to the backend follows a FIXED lifecycle through its state service, driven by
category: api-sdk-load-post-pattern
scope: the api-sdk-load-post-pattern specification
---

# Rule — api-sdk-load-post-pattern (page lifecycle: primary load, secondary loads, post)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A page connected to the backend follows a FIXED lifecycle through its state service, driven by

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

WRITE INFO: > File: 03-project-specs/frontend/angular/04-state-and-api-sdk/rules/api-sdk-load-post-pattern/api-sdk-load-post-pattern.md
> Level: L4 (per-technology) · Gate: connection-checker (lifecycle audit) · Kind: rule (boundary)

A page connected to the backend follows a FIXED lifecycle through its state service, driven by
the data service. The CRUD use-case set (read-all, read-one, create, update, delete) maps onto
the lifecycle: primary load on page init; secondary loads on user action or parameter change;
writes through a submit path. The lifecycle is deterministic and testable.

## use cases (the CRUD set mapped onto the lifecycle)
| Use case | Kind | Load or write | Where |
|----------|------|---------------|-------|
| Read all (list) | READ | PRIMARY LOAD — page init | data.list |
| Read one (getById) | READ | SECONDARY LOAD — action/param | data.getById |
| Create | WRITE | submit path | data.create |
| Update | WRITE | submit path | data.update |
| Delete | WRITE | submit path | data.delete |
| Refresh | READ | re-PRIMARY LOAD — after write | data.list |

## invariants (all MUST, no exceptions)
- PRIMARY LOAD: the state service MUST trigger the initial data load on page init (constructor
  or an `effect()` on a page-level signal) by calling a data-service method; loading/error/data
  signals MUST be set before and after. — MUST
- SECONDARY LOAD: parameter-driven or user-triggered reloads MUST go through the SAME state
  transition (loading=true → data service call → data/error); sections are re-rendered by signal
  change, never by imperative DOM manipulation. — MUST
- REFRESH: after any successful write, the state MUST re-trigger the PRIMARY LOAD so the list
  reflects the change. — MUST
- WRITE/SUBMIT (create, update, delete): each write MUST be a state-service method that
  (1) validates the payload, (2) sets a submitting/processing signal, (3) calls the matching
  data-service write method, (4) handles success (data + feedback + refresh) and error (mapped
  message + status reset). — MUST
- The data service MUST expose SEPARATE methods for the CRUD set: list, getById, create, update,
  delete. A write MUST NOT be conflated inside a load method, and an update/delete MUST NOT be
  implemented as a load (api-sdk-load-post-pattern). — MUST
- Every backend round-trip MUST be observable by the page: signals for loading, data, error,
  and (for writes) submitting + outcome; no fire-and-forget. — MUST
- The same lifecycle applies whether the data service returns mock (showcase) or real
  akuri-back data (api-sdk); the state logic MUST NOT branch on mock vs real. — MUST

Exceptions are a methodology decision, not a per-page freedom. — MUST

## Deterministic gate
- `deterministic/check-api-sdk-load-post-pattern.py <rule.md> [--root <repo> --instance <dir> --app-root <rel> --page <kebab>]`
  — exit 0 PASS / 1 FAIL. The engineering audit inspects ONE page: state service has a primary
  load (constructor/effect calling the data service), loading + submitting signals, and a write
  path for each of create/update/delete; data service exposes the CRUD set (list/getById + the
  three writes) as separate methods. Proximity: the probabilistic/ and deterministic/ companions
  are co-located.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
