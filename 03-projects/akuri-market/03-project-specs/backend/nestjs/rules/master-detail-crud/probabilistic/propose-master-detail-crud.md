---
file: propose-master-detail-crud.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_MASTER_DETAIL_CRUD
summary: A principal entity with a detail is TWO entities; detail CRUD is nested under the master.
category: probabilistic
scope: the probabilistic specification
---

# Proposer — master-detail-crud (probabilistic)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A principal entity with a detail is TWO entities; detail CRUD is nested under the master.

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

WRITE INFO: A principal entity with a detail is TWO entities; detail CRUD is nested under the master.
Your job: propose how the AI models a master-detail (e.g. invoice + invoice-item).

## what to guarantee
- Two entity files/classes in `domain/entities/`; the detail references the master by foreign-key
  (e.g. `invoiceId`), never an object graph.
- Detail use-cases in their own `core/<detail>/` + `lifecycle/<detail>/` folders; the detail
  operation first validates the master exists (throws `{Master}NotFoundError`).
- Detail endpoints nested under the master route (`/:id/items`).
- The detail is never a standalone top-level resource.

## status-ownership (ask, never assume)
For a master-detail, PROPOSE the mode per axis and have it approved before building:
- `recordStatus`: `independent` (default) | `inherited` — if inherited, the detail keeps its status
  column but syncs from the master and declares NO lifecycle methods.
- `workflowStatus`: `independent` (default) | `inherited` — if inherited, the detail mirrors the
  master's workflow and declares NO `canX()`/`x()` transitions of its own.
The two axes combine freely. Default is `independent`; inherited only on explicit approval.

## gate
`deterministic/check-master-detail-crud.py <rule.md>` exit 0.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
