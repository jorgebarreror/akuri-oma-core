---
file: dual-status.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: DUAL_STATUS
summary: A record's state is TWO orthogonal axes, never conflated into one field:
category: dual-status
scope: the dual-status specification
---

# Rule — dual-status

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A record's state is TWO orthogonal axes, never conflated into one field:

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/rules/dual-status/dual-status.md
> Level: L4 (per-technology) · Gate: structure-checker + test · Kind: rule (invariant)

A record's state is TWO orthogonal axes, never conflated into one field:

- **recordStatus** — register lifecycle (structural, business-agnostic). Values `ACTIVE | INACTIVE | DELETED | ARCHIVED`.
- **workflowStatus** — business process state (flow-dependent): `DRAFT | IN_PROGRESS | PENDING | COMPLETED | ...`.

A record can be ACTIVE at register level while IN_PROGRESS at flow level (or ARCHIVED + COMPLETED).
Bare `status` is forbidden as a public name. — MUST

Workflow transitions are IMMUTABLE state machines on the domain entity: each transition is a pair
`canX()` (guard, returns boolean) + `x()` (returns a NEW entity instance via `clone()`), and a
transition is only legal from a defined source state. `recordStatus` lifecycle ops
(`softDelete/archive/restore/suspend`) likewise return a new instance. An entity never mutates in
place. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
