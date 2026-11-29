---
file: media-pipeline.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: MEDIA_PIPELINE
summary: Once bytes are stored, they often need async processing (integrity validation, resize, OCR).
category: nestjs-arcitecture-patterns
---

# Media Pipeline (workflowStatus) — Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Once bytes are stored, they often need async processing (integrity validation, resize, OCR).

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

WRITE INFO: > Level L4 · Arena A3. Governs `MediaAsset.workflowStatus` in `dataconnect/schema/` and the
> post-upload processing chain. Closes gap **G5**.

## Problem

Once bytes are stored, they often need async processing (integrity validation, resize, OCR).
Doing this synchronously in the HTTP request blocks the caller; doing nothing means failed or
invalid binaries are served as if they were ready.

## When to use it

- Any module that stores media bytes whose readiness is a state, not an assumption
  (inspection media, property media, documents, cms assets).
- Whenever an upload must be *registered* first (R3) and processing happens later.

## Solution / implementation in this stack (2026-09-17)

A state machine on the registered row drives async processing:

```
UPLOADED → PROCESSING → READY
                      ↘ FAILED
```

Key A3 artifacts:
- `dataconnect/schema` `MediaAsset` table with `workflowStatus` (
  `UPLOADED|PROCESSING|READY|FAILED`) — `dataconnect/schema/platform.gql:32`.
- `UploadFileAndRegisterUseCase` runs a pipeline after registration that derives the next
  state.
- Integrity validator (magic bytes) marks `READY`/`FAILED`.

## Out of scope / limits

- Heavy resize/OCR remains a future hook via the `PROCESSING` state — the pipeline does not
  include it today.
- Does not replace the upload rules (R1–R10) — it is the processing half of P3.

## Deterministic gate and status

`check-media-pipeline.ts` (PASS): `MediaAsset.workflowStatus` machine exists
(UPLOADED|PROCESSING|READY|FAILED); `UploadFileAndRegisterUseCase` runs the pipeline after
registration. **Status: ✅ IMPLEMENTED.**

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
