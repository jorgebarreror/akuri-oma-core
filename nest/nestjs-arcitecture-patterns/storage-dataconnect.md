---
file: storage-dataconnect.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: STORAGE_DATACONNECT
summary: Firebase Storage is object storage with its own rules language; DataConnect (Postgres) holds
category: nestjs-arcitecture-patterns
---

# Storage with DataConnect — Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Firebase Storage is object storage with its own rules language; DataConnect (Postgres) holds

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

WRITE INFO: > Level L4 · Arena A3. Governs Firebase Storage policies + relational file metadata for a
> DataConnect-backed domain. Applies to `src/modules/main/substrate/file/` +
> `dataconnect/schema/platform.gql`. Source: `src/modules/00-patterns/storage-with-dataconnect.md`.

## Problem

Firebase Storage is object storage with its own rules language; DataConnect (Postgres) holds
relational data. Bytes and metadata must stay consistent: access control on the object must
match ownership in the database, and orphaned bytes must be preventable (compensation).

## When to use it

- Any module that persists file **metadata in DataConnect** while bytes live in Firebase
  Storage.
- Default for the `file` module and any consumer of media assets.

## Solution / implementation in this stack (2026-09-17)

- Relational metadata table `media_assets` in `dataconnect/schema/platform.gql:32`
  (`MediaAsset`, workflow state `UPLOADED/PROCESSING/READY/FAILED`).
- Hardened `storage.rules`: **no** global `allow read, write: if true` / `if request.auth != null`
  catch-all; per-path ownership; size cap (`request.resource.size`); the `/tasks` public
  bucket rule removed (closed G1).
- Compensating delete (R4 style) removes Storage bytes when the row save fails — same shape as
  the upload compensation.
- `POST /files/sign-url` + `POST /files/confirm-signed` for signed-URL flow with path
  ownership + expiry (closed G6).

## Out of scope / limits

- Does not define the processing chain (see Media Pipeline — P4).
- Does not decide which module owns which media — that is Data Ownership in the module's
  `02-strategies.md`.

## Deterministic gate and status

`check-storage-rules.ts` (PASS): hardened policy — no catch-all rules, size cap present, no
public `/tasks` rule. `check-upload-pipeline.ts` covers registration. **Status: ✅ IMPLEMENTED.**

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
