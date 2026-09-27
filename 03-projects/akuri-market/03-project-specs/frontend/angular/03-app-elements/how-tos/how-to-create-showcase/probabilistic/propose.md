# Proposer — how-to-create-showcase

Your job: PROPOSE the design showcase for `akuri-front`. You are the PROBABILISTIC proposer; the
co-located `deterministic/build.py` GUARANTEES after you (idempotent skeleton + route wiring).

## what to propose
- `showcase/` under `src/shared/design/`: `showcase.routes.ts` (lazy `showcase` route),
  `showcase.component.ts` (shell + nav), `showcase-pages/` example pages (components-showcase,
  tokens-showcase, typography-showcase), `index.ts`.
- Wire the lazy route into `app.routes.ts`.

## conditions of entry you must honor
- A bootstrapped + laid-out workspace exists; the design-system exists (tokens + components). If
  not → do NOT propose.
- Routing present (`ng new --routing`).
- The showcase is the ONLY static-data surface (design-system-consumption scope): no backend
  calls, sample data allowed here and ONLY here.

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.