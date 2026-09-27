# Propose — audit-fields

Probabilistic proposal for the audit-fields invariant.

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