---
file: read-models.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: READ_MODELS
summary: Heavy read paths (search / listing / feed) hit the canonical write schema with N+1 queries and
category: nestjs-arcitecture-patterns
---

# CQRS / Read Models — Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Heavy read paths (search / listing / feed) hit the canonical write schema with N+1 queries and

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

WRITE INFO: > Level L4 · Arena A3. Governs `dataconnect/schema/readmodels.gql` + connector queries. Phase 2
> of `00-other/implementation-plan.md`.

## Problem

Heavy read paths (search / listing / feed) hit the canonical write schema with N+1 queries and
expensive joins. As cards, lists and feeds grow, latency and query cost grow with them.

## When to use it

- Any module whose screens render **denormalized cards/lists/feeds** from multiple tables
  (property card, property detail, seller portfolio).
- Read paths with repeating N+1 (e.g. property + media + seller + availability).

## Solution / implementation in this stack (2026-09-18)

- 3 denormalized `@view` SQL models in `dataconnect/schema/readmodels.gql`:
  `PropertyCardView`, `PropertyDetailView`, `SellerPortfolioView`.
- Connector queries expose them to the application layer.
- `PropertyGetDetailViewUseCase` → `GET /properties/:id/detail` replaces the N+1.
- Validated on the SQL Connect emulator.

## Out of scope / limits

- Views are **read-only denormalizations**; writes stay on the canonical schema.
- Does not replace the canonical write entities — it adds a read path beside them.

## Deterministic gate and status

`check-read-models.ts` (PASS): `readmodels.gql` declares the 3 `@view` types as SQL views;
connector queries exist; the consuming use-case exists. **Status: ✅ IMPLEMENTED.**

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
