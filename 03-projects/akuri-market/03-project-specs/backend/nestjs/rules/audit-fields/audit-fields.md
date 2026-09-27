---
file: audit-fields.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: AUDIT_FIELDS
summary: EVERY persisted record carries, alongside `recordStatus` + `workflowStatus` (rule dual-status),
category: audit-fields
scope: the audit-fields specification
---

# Rule — audit-fields (golden rule: data auditability)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: EVERY persisted record carries, alongside `recordStatus` + `workflowStatus` (rule dual-status),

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/rules/audit-fields/audit-fields.md
> Level: L4 (per-technology) + transversal L3 · Gate: structure-checker · Kind: rule (invariant)

EVERY persisted record carries, alongside `recordStatus` + `workflowStatus` (rule dual-status),
a full, MANDATORY audit trail. These fields are the base of data auditability and are required
on ALL tables/models/entities that persist business state. — MUST

The audit fields:

- **createdBy** — the actor who created the record. Required on create. — MUST
- **updatedBy** — the actor who last modified it. Updated on every write. — MUST
- **deletedBy** — the actor who soft-deleted it; NULL while the record is not deleted. — MUST
- **deletedAt** — timestamp of the soft-delete; NULL while the record is not deleted. — MUST
- **createdAt** — timestamp of creation (immutable after create). — MUST
- **updatedAt** — timestamp of the last modification (auto-updated). — MUST

The actor (`*By`) is the authenticated user, identified in the sandbox by the stable `firebaseUid`
(shared with akuri-market-backend). When no authenticated actor exists (system/bootstrap writes),
it records the reserved value `system`.

A soft delete is NEVER a physical removal: it sets `recordStatus = DELETED`, `deletedBy`,
and `deletedAt`, preserving the row and its audit trail for traceability. Physical purge is a
separate, explicit, gated operation. — MUST

## Deterministic gate
- structure-checker: the schema/model/entity declares the full audit field set
  (`createdBy`, `updatedBy`, `deletedBy`, `deletedAt`, `createdAt`, `updatedAt`)
  alongside `recordStatus` and `workflowStatus`. Missing any of them → FAIL (invariant).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
