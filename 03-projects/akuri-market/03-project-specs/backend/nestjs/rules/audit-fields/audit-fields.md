# Rule — audit-fields (golden rule: data auditability)

> File: 03-project-specs/backend/nestjs/rules/audit-fields/audit-fields.md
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