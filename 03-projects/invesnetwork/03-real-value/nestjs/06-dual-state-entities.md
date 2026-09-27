---
file: 06-dual-state-entities.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 06_DUAL_STATE_ENTITIES
summary: Every business record carries **two independent statuses** that serve different purposes:
category: nestjs
scope: the nestjs specification
---

# Dual-State Entities

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Every business record carries **two independent statuses** that serve different purposes:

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

WRITE INFO: ## What it is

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

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
