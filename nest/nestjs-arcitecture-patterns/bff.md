---
file: bff.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: BFF
summary: A single client screen frequently needs data from several modules (property + media +
category: nestjs-arcitecture-patterns
---

# BFF / Aggregation — Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A single client screen frequently needs data from several modules (property + media +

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

WRITE INFO: > Level L4 · Arena A3. Governs the detail-feed aggregation for the property buyer flow. Phase 5
> of `00-other/implementation-plan.md`.

## Problem

A single client screen frequently needs data from several modules (property + media +
availability + seller). Naive composition causes N+1 round trips per screen and couples the
frontend to module internals.

## When to use it

- Any client-facing aggregate query/controller that composes across modules or views.
- Current usage: the property buyer detail screen.

## Solution / implementation in this stack (2026-09-18)

- `PropertyDetailFeedUseCase` aggregates the `PropertyDetailView` read model (1 DataConnect
  call) + a signed main-image URL.
- `GET /properties/:id/feed` serves the buyer detail screen in **≤2 calls**.

```
GET /properties/:id/feed
 ├─ 1 DataConnect query  (PropertyDetailView)
 └─ 1 signed media URL   (Storage sign URL)
 → screen data in ≤2 calls
```

## Out of scope / limits

- The BFF composes reads; it does not own write paths.
- It builds on the read models (P8), not on the canonical write schema.

## Deterministic gate and status

`check-bff.ts` (PASS): `PropertyDetailView` (Phase 2) exists as the base of the detail
aggregate; `PropertyDetailFeedUseCase` exists and composes view + signed media URL.
**Status: ✅ IMPLEMENTED.**

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
