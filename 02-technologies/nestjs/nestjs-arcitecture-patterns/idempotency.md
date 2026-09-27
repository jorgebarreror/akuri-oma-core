# Business Idempotency Engine — Pattern

> Level L4 · Arena A3. Governs `src/modules/engines/idempotency-engine/` and the
> `idempotency_requests` table. Phase 1 of `00-other/implementation-plan.md`.

## Problem

A client that retries a mutating request — network retry, double-click, webhook re-delivery —
can apply the same effect twice. The result is duplicates (double payment, double creation,
double email).

## When to use it

- Every `@Post` / mutating use-case + connector mutation that must be safe to retry.
- Cross-module processes where a repeat of an earlier step must be a no-op.
- (By design, NOT applied to the provider-favorite toggle — see `00-other/implementation-plan.md`
  § Phase 1 for the rationale.)

## Solution / implementation in this stack (2026-09-17)

Dedupe table + global interceptor:

- `idempotency_requests` table declared in `dataconnect/schema/idempotency.gql` with a
  **UNIQUE `idempotencyKey`**.
- Global `idempotency-engine` module (`@Global`).
- `@Idempotent()` decorator + interceptor that checks-then-writes keyed by the request's
  idempotency key; a duplicate key returns the stored result (or is a no-op) instead of
  re-executing.
- Wired on 3 endpoints today: property create, closing initiate, property inquiry.

## Out of scope / limits

- Does not replace the outbox (P2): idempotency guards *inbound* duplicate requests;
  the outbox guards *outbound* event delivery. They complement each other.
- Opt-outs are intentional and must be declared (e.g. provider-favorite toggle).

## Deterministic gate and status

`check-idempotency.ts` (PASS): table declared with UNIQUE key, `idempotency-engine` module
exists, `@Idempotent()` decorator + interceptor wired, endpoints using it enumerated.
**Status: ✅ IMPLEMENTED.**