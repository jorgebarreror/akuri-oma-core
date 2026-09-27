---
file: pagination.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: PAGINATION
summary: List endpoints without a uniform shape force each client to parse ad-hoc responses,
category: nestjs.implementation.patterns
---

# Pagination Envelope — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: List endpoints without a uniform shape force each client to parse ad-hoc responses,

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

WRITE INFO: > Level L4 · Arena A3 · Governs every list endpoint and find-all use case ·
> Type: implementation · Base: A2 `rules/pagination` (invesnetwork).

## Problem

List endpoints without a uniform shape force each client to parse ad-hoc responses,
break on renames, and cannot page consistently. Inconsistent envelopes multiply
client-side work and defeat generated SDKs.

## When to use it

- **Every list/find-all endpoint and use case** returns the uniform envelope.
- Part of the golden rules (invesnetwork A2 `rules/pagination`, 12 rules).

## Solution / implementation in this stack

The canonical envelope (single shared file, no per-module re-declaration):

```json
{ "items": [], "total": 0, "page": 1, "limit": 20, "totalPages": 1 }
```

| Field | Meaning |
|-------|---------|
| `items` | the page content |
| `total` | total records matching the filter (not the page size) |
| `page` | 1-based current page |
| `limit` | page size requested/applied |
| `totalPages` | `ceil(total / limit)` |

Rules:
- One canonical implementation in `src/shared/` (e.g. `shared/contracts` or
  `shared/dtos`); modules import it, they never redefine it.
- Find-all use cases accept `{page, limit, …filters}` and return the envelope
  (`check-use-cases-paginated`).
- Response DTOs map the envelope via their `static from(...)` mapper
  (`controller-policies.md`).

## Out of scope / limits

- Does not define the filter grammar nor default limits (module/endpoint concern).
- Cursor pagination is not this envelope (offset/limit only).

## Deterministic gate and status

`check-use-cases-paginated` (module audit). **Status: ✅ in use**
(A2 `rules/pagination`; every `invesback` list endpoint).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
