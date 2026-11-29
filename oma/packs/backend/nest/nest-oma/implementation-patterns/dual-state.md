---
file: dual-state.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: DUAL_STATE
summary: >-
  Business records carry two independent statuses that are often conflated:
category: nestjs.implementation.patterns
---

# Dual-State Entity — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Business records carry two independent statuses that are often conflated:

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

WRITE INFO: > Level L4 · Arena A3 · Governs every entity in `src/modules/*/domain/entities/*.entity.ts` ·
> Type: implementation · Base: Hexagonal (P1) — architectural decoupling.

## Problem

Business records carry two independent statuses that are often conflated:
- the **structural lifecycle** of the record in storage (active, soft-deleted,
  archived, suspended, purged), and
- the **business process state** of the entity (DRAFT → IN_PROGRESS → COMPLETED).

Conflating them (one `status` column) makes every business rule fight the storage
rules: a "suspended" plan cannot be distinguished from a "draft" one, and workflow
transitions accidentally overwrite lifecycle flags.

## When to use it

- **Every business entity** in a module uses this pattern by default.
- Workflow status is optional (an entity without a business process may omit it);
  `recordStatus` is mandatory.

## Solution / implementation in this stack

Two private, `readonly` statuses with getters; transitions return **new immutable
instances** via a private `clone()`; a static factory creates the initial state;
`canX()` guards precede each transition.

Real A3 reference: `invesback/src/modules/business-operation/delivery-notes/domain/entities/delivery_note.entity.ts`

```ts
export class DeliveryNote {
  private readonly _workflowStatus: DeliveryNoteWorkflowStatus;
  private readonly _recordStatus: RecordStatus;

  constructor(
    public readonly id: string,
    public readonly code: string,
    workflowStatus: DeliveryNoteWorkflowStatus = DeliveryNoteWorkflowStatus.DRAFT,
    recordStatus: RecordStatus = RecordStatus.ACTIVE,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) { this._workflowStatus = workflowStatus; this._recordStatus = recordStatus; }

  get recordStatus(): RecordStatus { return this._recordStatus; }
  get workflowStatus(): DeliveryNoteWorkflowStatus { return this._workflowStatus; }

  static create(props: { id?: string; code: string }): DeliveryNote {
    return new DeliveryNote(props.id || randomUUID(), props.code);
  }

  private clone(overrides: Partial<{ workflowStatus: DeliveryNoteWorkflowStatus;
    recordStatus: RecordStatus; code: string; updatedAt: Date }>): DeliveryNote { /* … */ }

  // workflow transitions
  canStartProgress(): boolean { return this._workflowStatus === DeliveryNoteWorkflowStatus.DRAFT; }
  startProgress(): DeliveryNote { return this.clone({ workflowStatus: DeliveryNoteWorkflowStatus.IN_PROGRESS }); }

  // lifecycle (RecordStatus) transitions
  softDelete(): DeliveryNote { return this.clone({ recordStatus: RecordStatus.DELETED }); }
  archive(): DeliveryNote   { return this.clone({ recordStatus: RecordStatus.ARCHIVED }); }
  restore(): DeliveryNote   { return this.clone({ recordStatus: RecordStatus.ACTIVE }); }
  suspend(): DeliveryNote   { return this.clone({ recordStatus: RecordStatus.INACTIVE }); }
  purge(): void             { /* removed from storage by the repository */ }
}
```

Rules:
- `RecordStatus` lives once in `@/shared/contracts/enums/record-status.enum.ts` (string enum).
- `*WorkflowStatus` is a module-owned string enum in `domain/enums/`.
- Entities declare **no framework imports** (Hexagonal: `check-no-framework-in-domain`).
- State-transition unit tests are co-located (behavior-gate).
- Composite helpers exist where the business needs them, e.g.
  `isActive()` = `recordStatus === ACTIVE && workflowStatus === ACTIVE` (see
  `subscriptions/Plan`).

## Out of scope / limits

- Does not decide persistence mapping (Prisma/DataConnect do that).
- Workflow status values are feature-specific; the pattern fixes the *mechanism*, not
  the state machine.

## Deterministic gate and status

`check-dual-status` (entity header, dual status + getters, no setter leaks) via the
module audit orchestrator. **Status: ✅ in use** (`delivery-notes`, `inventory-stock`,
`subscriptions`, `invoice`, …).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
