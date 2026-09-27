# Propose — how-to-configure-bootstrap-firebase

Probabilistic proposal for the bootstrap configuration piece.

## Problem
The NestJS `main.ts` bootstrap accumulates a complex, cross-cutting configuration. Without a
deterministic how-to, each instance hand-writes it differently and drifts from `akuri-market-backend`.

## Proposed construction
A deterministic how-to (build.py) that, given `--instance`, idempotently writes this ONE piece into
`src/main.ts` (and supporting files), matching the real `akuri-market-backend` pattern.

## Rules that govern
- rule `canonical-files` (bootstrap lives in a canonical file; the how-to is idempotent, non-destructive).
- rule `bilingual-swagger` (Swagger texts carry en + es).
- P03-SECURITY (no service-account JSON in source; credentials from env only).

## Gate
Deterministic `deterministic/check.py` (form) + a behavior gate on boot.

## Boundaries
Each how-to is ONE piece; the `orchestrate-bootstrap-nestjs` orchestrator composes them in order.
