# Propose — pagination

Probabilistic proposal for the uniform pagination invariant.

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