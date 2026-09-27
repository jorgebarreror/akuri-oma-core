# Dual-State Entities

## What it is

Every business record carries **two independent statuses** that serve different purposes:

1. **Record Status** (structural lifecycle): Is the record active, soft-deleted, archived, or suspended in storage?
2. **Workflow Status** (business process): What stage is the record at in its business process? (e.g., DRAFT → IN_PROGRESS → COMPLETED)

These are deliberately separate because a record can be "archived" (structural) while still being "in progress" (business), or "active" (structural) but "draft" (business).

## What it does

- **RecordStatus** (shared across all entities):
  - `ACTIVE` — normal, visible, operable
  - `INACTIVE` — suspended, temporarily hidden
  - `ARCHIVED` — long-term storage, hidden from active views
  - `DELETED` — soft-deleted, recoverable

- **WorkflowStatus** (unique per entity type):
  - Examples: `DRAFT → IN_PROGRESS → COMPLETED → CANCELLED`
  - Examples: `PENDING → APPROVED → REJECTED`
  - Each entity defines its own valid transitions

## How it's implemented

1. **RecordStatus** is defined once in a shared enum (`record-status.enum.ts`)
2. Each entity type defines its own `WorkflowStatus` enum in its domain folder
3. Entities use **immutable transitions**: each state change returns a new instance (never mutates in place)
4. **Guard methods** (`canStartProgress()`, `canComplete()`, etc.) check if a transition is valid before executing it
5. **WorkflowTransitionGuard** validates transitions at the API level, rejecting illegal state changes with clear error messages
6. **Lifecycle controllers** handle RecordStatus transitions (soft-delete, archive, restore, suspend)
7. **Workflow controllers** handle WorkflowStatus transitions (start progress, complete, cancel)

## Why it matters

- **Separation of concerns**: Storage lifecycle doesn't interfere with business logic
- **Flexibility**: You can archive a "draft" record without affecting its business state
- **Audit clarity**: The audit trail shows both structural and business changes separately
- **Prevents bugs**: Impossible to accidentally overwrite workflow status with a delete, or vice versa
- **Consistent patterns**: Every entity follows the same two-status model

## Technical reasons

- Immutable entities (clone on transition) prevent race conditions in concurrent updates
- Guard methods make transition rules explicit and testable
- Separate enums for RecordStatus (shared) and WorkflowStatus (per-entity) keep the types clean
- The dual-state pattern composes with audit fields and entity profiles
