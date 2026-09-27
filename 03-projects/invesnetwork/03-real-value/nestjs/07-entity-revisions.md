---
file: 07-entity-revisions.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 07_ENTITY_REVISIONS
summary: The system that **remembers every change** made to a record and allows **reverting to any previous version**. When someone edits a property listing, the syst
category: nestjs
scope: the nestjs specification
---

# Entity Revisions & Revert

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The system that **remembers every change** made to a record and allows **reverting to any previous version**. When someone edits a property listing, the system saves both the old and new versions, and an authorized user can undo the change by reverting to the previous version.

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

The system that **remembers every change** made to a record and allows **reverting to any previous version**. When someone edits a property listing, the system saves both the old and new versions, and an authorized user can undo the change by reverting to the previous version.

## What it does

- **Automatic Revision Recording**: Every create, update, and delete operation saves a revision snapshot
- **Delta Storage**: Only the changes (delta) are stored, not the full record — saving storage space
- **Revert to Previous Version**: Any revision can be applied to restore the record to a previous state
- **Revision History**: View the complete history of changes for any record
- **Nested Revisions**: Parent-child relationships track related changes (e.g., updating a property and its images in one operation)

## How it's implemented

1. **RevisionRecorderService** captures revisions automatically when records are modified
2. **FirestoreRevisionStore** persists revisions to Firestore (one collection per entity type)
3. Each revision stores: the entity ID, the action (CREATE/UPDATE/DELETE), the delta (what changed), the actor (who made the change), and a timestamp
4. **RevertService** reads a revision and applies the stored data back to the entity through the normal service layer — meaning **all permissions and validation are re-applied** during revert
5. The `revisions.controller.ts` exposes endpoints to list revisions and trigger reverts

### How revert works

1. User requests revert of revision #42 for property "abc-123"
2. System reads revision #42 → contains the previous state of the property
3. System calls `propertyService.update('abc-123', revision.data)` — the normal update path
4. This triggers all the same guards, validators, and audit fields as a manual edit
5. A new revision (#43) is created for the revert itself — maintaining a complete audit trail

## Why it matters

- **Error recovery**: Mistaken edits can be undone instantly
- **Audit compliance**: Complete history of every change with who/when/what
- **Data integrity**: Revert goes through normal validation — can't restore invalid states
- **Legal requirements**: Some industries require complete change history
- **User confidence**: Users can edit freely knowing they can always undo

## Technical reasons

- Delta storage (not full snapshots) reduces storage costs by 60-80%
- Revert-through-service ensures permissions are re-checked (a user who can't edit normally can't revert either)
- Storing revisions in Firestore (not the primary DB) avoids impacting transactional performance
- The revision ID is deterministic, enabling optimistic concurrency checks

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
