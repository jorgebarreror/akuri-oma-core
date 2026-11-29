---
file: upload-strategy.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: UPLOAD_STRATEGY
summary: >-
  Uploads must be safe, deterministic and auditable: any client could push arbitrary bytes with
category: nestjs-arcitecture-patterns
---

# Upload Strategy (R1–R10) + Signed URLs — Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Uploads must be safe, deterministic and auditable: any client could push arbitrary bytes with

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

WRITE INFO: > Level L4 · Arena A3. Governs every place bytes persist to Storage (5 mapped paths).
> Source: `src/modules/00-patterns/upload-strategy.md`.

## Problem

Uploads must be safe, deterministic and auditable: any client could push arbitrary bytes with
arbitrary paths, sizes or content types. Untrusted uploads mean storage abuse, path
collisions, unvalidated binaries and orphaned bytes after row deletion.

## When to use it

- Every place where **bytes persist to Firebase Storage** (5 paths mapped in
  upload-strategy.md: inspection media, property media, avatars, documents, cms assets).
- Any module with a `@UploadedFile` controller endpoint or a `FILE_STORAGE_PORT` /
  `FileServicePort` / `UploadFileAndRegisterUseCase` use.

## Solution / implementation in this stack (2026-09-17)

Strict fixed rules R1–R10: **one gate, validation, registration, compensation, lifecycle**.

| Rule | Implementation (A3) |
|------|---------------------|
| R1 deterministic hierarchical paths | `domain/types/file.input.ts:139` — `resolveStoragePath` → `users/{uid}/{scope}/{entityId}/{folder}/{uuid}{suffix}` |
| R2 pre-generated UUID + Sharp variants | `file.upload.use-case.ts:107` — `gallery_1200` / `thumb_400` |
| R3 registration on EVERY upload | `UploadFileAndRegisterUseCase` registers `media_assets` on all 5 paths |
| R4 compensation (orphan prevention) | compensating delete removes bytes when row save fails |
| R5 purge deletes bytes | `file.purge` / `media.purge` delete bytes BEFORE row purge |
| Signed URL flow | `POST /files/sign-url` + `POST /files/confirm-signed` (path ownership + expiry) |
| Validation gate | one entry gate (integrity validator, magic bytes) |

## Out of scope / limits

- Does not define the async processing after registration (that is the Media Pipeline — P4).
- Heavy resize/OCR remains a future hook via the `PROCESSING` workflow state.

## Deterministic gate and status

- `check-upload-pipeline.ts` (PASS): every `@UploadedFile` controller referencing the file
  pipeline conforms to R1–R5, R7, R9.
- `check-storage-rules.ts` (PASS): hardened storage rules (no catch-all, size cap, ownership).
**Status: ✅ IMPLEMENTED.**

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
