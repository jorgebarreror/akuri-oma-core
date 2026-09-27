---
file: propose-pagination.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_PAGINATION
summary: Probabilistic proposal for the uniform pagination invariant.
category: probabilistic
scope: the probabilistic specification
---

# Propose — pagination

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Probabilistic proposal for the uniform pagination invariant.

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

WRITE INFO: Probabilistic proposal for the uniform pagination invariant.

## Problem
Each module could invent its own list envelope and pagination, so the frontend cannot rely on a
single contract across the API. `akuri-market-backend` already centralizes it
(`src/shared/dtos/paginated-response.ts`) — that mechanism should become a mandatory transversal rule.

## Proposed invariant
Every list endpoint returns the same envelope `{ items, total, page, limit, totalPages }`, and the
pagination/sorting/search normalization lives in ONE canonical shared file used by all modules.

## Rules that govern
- rule `zero-entities` (controllers trade DTOs — the envelope is the DTO).
- rule `canonical-files` (a single shared paginated DTO, not per-module copies).
- rule `bilingual-swagger` (the envelope fields carry en + es doc).

## Gate
Deterministic `check-pagination.py`: confirms the rule enumerates the envelope + defaults, and
that the shared canonical file declares them. Behavior is proven by a module's list test.

## Boundaries
- `total` is the count BEFORE pagination; `totalPages` derives from `total / limit`.
- `limit` is clamped to `maxLimit = 100`; `page` is `>= 1`; any malformed/absent param falls back
  to the defaults.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
