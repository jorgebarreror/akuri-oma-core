---
file: propose-audit-fields.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_AUDIT_FIELDS
summary: Probabilistic proposal for the audit-fields invariant.
category: probabilistic
scope: the probabilistic specification
---

# Propose — audit-fields

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Probabilistic proposal for the audit-fields invariant.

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

WRITE INFO: Probabilistic proposal for the audit-fields invariant.

## Problem
Records carry only recordStatus/workflowStatus/createdAt/updatedAt. Without `deletedAt` and the
`*By` actor fields there is no data auditability: you cannot tell WHO did WHAT, WHEN, or whether a
row is soft-deleted. Audit fields are the base of data traceability.

## Proposed invariant
EVERY persisted business record declares the full audit set as mandatory columns:
`createdBy`, `updatedBy`, `deletedBy`, `deletedAt`, `createdAt`, `updatedAt`,
alongside `recordStatus` and `workflowStatus` (rule dual-status).

## Rules that govern
- rule `dual-status` (recordStatus + workflowStatus orthogonality, never conflated).
- rule `domain-pure` / `canonical-files` (the fields are declared in schema + entity + adapter).
- rule `domain-errors` (bilingual; soft-delete of a missing record → NotFound, not silent).

## Gate
Deterministic `check-audit-fields.py`: confirms the 6 audit fields + the 2 status fields are all
present in the schema model, the domain entity, and are mapped by the adapter. Missing any → FAIL.

## Boundaries
- The `*By` actor in the sandbox is the stable `firebaseUid`; reserved value `system` for
  bootstrap/system writes. The production backend behind akuri-market-backend registers the
  resolved authenticated actor (service account or user uid).
- Soft-delete is distinguished from physical purge (gated, explicit operation only).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
