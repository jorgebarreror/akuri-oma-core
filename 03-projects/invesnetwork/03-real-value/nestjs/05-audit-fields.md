---
file: 05-audit-fields.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 05_AUDIT_FIELDS
summary: Every record in the system **automatically tracks its own history** — who created it, who last modified it, when it was created, when it was updated, and if 
category: nestjs
scope: the nestjs specification
---

# Audit Fields (Golden Rule)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Every record in the system **automatically tracks its own history** — who created it, who last modified it, when it was created, when it was updated, and if applicable, who deleted it and when. This is a non-negotiable rule applied to every single database record.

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

Every record in the system **automatically tracks its own history** — who created it, who last modified it, when it was created, when it was updated, and if applicable, who deleted it and when. This is a non-negotiable rule applied to every single database record.

## What it does

- **createdAt**: Timestamp when the record was first created
- **updatedAt**: Timestamp when the record was last modified
- **createdBy**: The user ID (Firebase UID) of whoever created the record
- **updatedBy**: The user ID of whoever last modified the record
- **deletedAt**: Timestamp when the record was soft-deleted (null while active)
- **deletedBy**: The user ID of whoever soft-deleted the record

## How it's implemented

1. **AuditFields utility** (`audit-fields.ts`) is called on every create and update operation
2. On **create**: sets `createdAt`, `updatedAt` to now; sets `createdBy`, `updatedBy` from the authenticated user context
3. On **update**: sets `updatedAt` to now; sets `updatedBy` from the authenticated user context
4. On **soft-delete**: sets `deletedAt` and `deletedBy`; the record is NOT removed from the database
5. System-initiated writes use `SYSTEM_ACTOR = 'system'` as the actor ID
6. The repository layer fills these fields automatically — business code never manually sets them

## Why it matters

- **Accountability**: Every change has an author — no anonymous modifications
- **Compliance**: Legal and regulatory requirements often mandate audit trails
- **Debugging**: When something goes wrong, you can trace exactly who changed what and when
- **Recovery**: Soft-delete with audit fields allows restoring accidentally deleted records
- **Legal evidence**: Audit trails can serve as evidence in disputes

## Technical reasons

- Filling fields at the repository level (not controller level) ensures they're set consistently regardless of how the mutation happens (API, webhook, automation, seed)
- The authenticated user context is extracted from the Firebase token, never from client-supplied data
- Soft-delete preserves the record for audit purposes while hiding it from normal queries
- The `SYSTEM_ACTOR` sentinel distinguishes automated changes from human changes

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
