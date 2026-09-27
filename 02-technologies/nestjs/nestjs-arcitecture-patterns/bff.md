# BFF / Aggregation — Pattern

> Level L4 · Arena A3. Governs the detail-feed aggregation for the property buyer flow. Phase 5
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