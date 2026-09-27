---
file: 08-content-versions.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 08_CONTENT_VERSIONS
summary: A system for managing **multiple versions of content** — like a document editor's "draft" and "published" modes. Content creators can work on changes in a dr
category: nestjs
scope: the nestjs specification
---

# Content Versions (Draft/Published)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A system for managing **multiple versions of content** — like a document editor's "draft" and "published" modes. Content creators can work on changes in a draft version without affecting what the public sees, then publish when ready.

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

A system for managing **multiple versions of content** — like a document editor's "draft" and "published" modes. Content creators can work on changes in a draft version without affecting what the public sees, then publish when ready.

## What it does

- **Draft/Published Lifecycle**: Content exists in DRAFT, PUBLISHED, or ARCHIVED states
- **Delta-Based Versioning**: Only changes between versions are stored (like entity revisions)
- **Optimistic Concurrency**: Uses hash-based versioning to prevent conflicting edits — if someone else edited the same content, you get a clear error instead of a silent overwrite
- **Version Comparison**: Compare what changed between draft and published versions
- **Publish/Unpublish**: Promote draft to published, or unpublish back to draft

## How it's implemented

1. **ContentVersionService** manages version CRUD operations
2. **FirestoreContentVersionStore** persists versions to Firestore
3. Each version stores: the entity ID, the version hash (for optimistic locking), the delta from the previous version, and metadata
4. **VersionHashMismatchError** is thrown when someone tries to update a version that has changed since they last read it — preventing lost updates
5. The `content-version.module.ts` wires everything together as a NestJS module

### How draft/publish works

1. Content is published at version 1
2. Creator starts editing → system creates a DRAFT version 2 (delta from version 1)
3. Creator saves draft → only the delta is stored, published version 1 remains visible to public
4. Creator publishes → version 2 becomes the new published version
5. If someone else edited between step 2 and 4, the hash mismatch triggers an error

## Why it matters

- **Safe editing**: Creators can iterate on content without affecting the live site
- **No data loss**: Delta storage means every intermediate state is preserved
- **Conflict prevention**: Optimistic locking prevents two people from silently overwriting each other
- **Content review**: Drafts can be reviewed before going live
- **Rollback**: Unpublishing reverts to the previous published version

## Technical reasons

- Delta-based storage is far more efficient than full snapshots for content that changes frequently
- Hash-based optimistic concurrency is simpler and more reliable than version numbers
- Firestore's document model naturally supports versioned content
- The service layer ensures all business rules are enforced during publish/unpublish

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
