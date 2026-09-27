---
file: 04-entity-profiles.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 04_ENTITY_PROFILES
summary: A **configuration-driven system** that defines how each type of business record behaves — what audit fields it tracks, how it can be deleted, what state tran
category: nestjs
scope: the nestjs specification
---

# Entity Profiles (Declarative Audit + Flow Rules)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A **configuration-driven system** that defines how each type of business record behaves — what audit fields it tracks, how it can be deleted, what state transitions it supports, and whether it belongs to an organization. Instead of writing this logic per entity, you declare it once and the system enforces it.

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

A **configuration-driven system** that defines how each type of business record behaves — what audit fields it tracks, how it can be deleted, what state transitions it supports, and whether it belongs to an organization. Instead of writing this logic per entity, you declare it once and the system enforces it.

## What it does

- **Audit Fields Declaration**: Specifies which audit columns (createdAt, updatedAt, createdBy, etc.) are enforced on each entity
- **Soft Delete Configuration**: Defines how records aresoft-deleted (which field, what value marks "deleted", what value marks "archived")
- **Workflow Transitions**: Declares the allowed state machine (e.g., DRAFT → IN_PROGRESS → COMPLETED → CANCELLED)
- **Organization Scoping**: Marks whether an entity is org-scoped (filtered by organization)
- **Revision Tracking**: Marks whether an entity tracks revisions for revert capability

### Example entity profile

```typescript
const propertyProfile: EntityProfile = {
  auditFields: true,        // enforce createdAt/updatedAt/createdBy/updatedBy
  softDelete: {
    statusField: 'status',
    deleted: 'DELETED',
    archived: 'ARCHIVED',
  },
  workflow: {
    statusField: 'status',
    initial: 'DRAFT',
    transitions: {
      DRAFT: ['ACTIVE'],
      ACTIVE: ['SOLD', 'ARCHIVED'],
      ARCHIVED: ['ACTIVE'],
    },
  },
  orgScoped: true,          // filtered by organization
  revisioned: true,         // tracks revisions for revert
};
```

## How it's implemented

1. **EntityProfileRegistry** stores profiles for each entity type (currently pilot: properties, listings, offers, projects, tasks)
2. **AuditFields utility** automatically sets `createdAt`, `updatedAt`, `createdBy`, `updatedBy` on every write
3. **SoftDeleteRouter** provides uniform `softDelete()` and `restore()` methods for all entities
4. **WorkflowTransitionGuard** validates that state transitions follow the declared rules — rejects illegal transitions
5. **Gate checker** (`entity-profile.rule.ts`) verifies that entities with profiles actually have the declared columns and follow the rules

## Why it matters

- **Consistency**: Every entity follows the same patterns — no ad-hoc audit logic
- **Reduced bugs**: The system prevents illegal state transitions automatically
- **Faster development**: Adding a new entity只需要 declare its profile, not re-implement audit/delete/workflow logic
- **Compliance**: Audit trails are guaranteed, not optional
- **Testability**: One test suite validates all entity profiles

## Technical reasons

- Declarative profiles are easier to review than imperative code
- The gate checker catches drift between the profile and the actual entity
- Workflow transitions are validated at the guard level, before business logic runs
- Pilot entities (properties, listings, offers, projects, tasks) prove the pattern works before scaling

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
