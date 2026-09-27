---
file: master-detail-crud.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: MASTER_DETAIL_CRUD
summary: A principal entity with a detail (e.g. an invoice with its invoice-items) is modeled as TWO
category: master-detail-crud
scope: the master-detail-crud specification
---

# Rule — master-detail-crud

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A principal entity with a detail (e.g. an invoice with its invoice-items) is modeled as TWO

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/rules/master-detail-crud/master-detail-crud.md
> Level: L4 (per-technology) · Gate: structure-checker + connection-checker · Kind: rule (invariant)

A principal entity with a detail (e.g. an invoice with its invoice-items) is modeled as TWO
entities in the same module, and the detail CRUD is NESTED under the master. — MUST

- The detail is a separate entity file + class in `domain/entities/`, referencing the master by a
  foreign-key field (e.g. `invoiceId`), NOT by an object graph. — MUST
- The detail use-cases live in their OWN `core/<detail>/` and `lifecycle/<detail>/` folders, and
  every detail operation first validates that the master EXISTS (throws `{Master}NotFoundError`
WRITE INFO:   if not) — enforced in the detail use-case, not the controller. — MUST
- Detail endpoints are nested under the master route (`POST /:id/items`, `GET /:id/items`,
  `GET /items/:itemId`, `PATCH /items/:itemId`, `DELETE /items/:itemId`). — MUST
- The detail does NOT exist as a standalone top-level resource; it is always reachable through
  its master. — MUST

### status-ownership (which axes the detail owns vs mirrors)

Every record still carries BOTH dual-status axes (rule `dual-status`); what varies is whether a
DETAIL owns its axes or synchronizes them from its master. Declared per axis — `recordStatus`
and `workflowStatus` — each as `independent` (default) or `inherited`, both axes combinable:

| mode per axis | behavior of the detail |
|---------------|------------------------|
| `independent` (default) | the detail has its own axis: own value, own transitions/lifecycle (rule `dual-status` applies fully). |
| `inherited` | the detail KEEPS its status column (value persisted, mirroring the master) but it is SYNCHRONIZED FROM the master: the detail declares NO transitions (workflow) / NO lifecycle ops (recordStatus); its value is written only by the master-driven flow and read as a mirror. |

- The default, when not declared, is `independent` — a programmer opts into `inherited`
  explicitly, never silently. — MUST
- The two axes combine freely: `record-inherited + workflow-independent`,
  `record-independent + workflow-inherited`, and both-inherited/independent are all valid. — MUST
- A detail whose `workflowStatus` is `inherited` MUST have NO workflow-transition methods
  (`canX()`/`x()`) of its own. — MUST
- A detail whose `recordStatus` is `inherited` MUST have NO lifecycle methods
  (`softDelete/archive/restore/suspend/purge`) of its own. — MUST
- The master, in every mode, always owns BOTH axes fully (it is the source of truth). — MUST
- The declaration is a MODEL decision: it lives in the feature/architecture (L2) and is passed to
  the orchestrator by flag (`--status-record`, `--status-workflow`); the orchestrator forwards it
  to the entity builder, and the deterministic gate verifies the built code matches the mode. — MUST
- All the nested-CRUD invariants above apply unchanged in every ownership mode. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
