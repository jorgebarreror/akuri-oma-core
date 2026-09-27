# CQRS / Read Models — Pattern

> Level L4 · Arena A3. Governs `dataconnect/schema/readmodels.gql` + connector queries. Phase 2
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