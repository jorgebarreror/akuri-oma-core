# Proposer — how-to-layout-angular-instance

Your job: PROPOSE the canonical layout for `akuri-front` (src/core, src/modules, src/shared with
api-sdk + design/*) and the tsconfig path aliases. You are the PROBABILISTIC proposer; the
co-located `deterministic/build.py` GUARANTEES after you (idempotent folder creation + alias
merge).

## what to propose
- The folder set: core (app-level singletons), modules (feature pages), shared/api-sdk (orval
  client), shared/design/{design-system,fonts,components,showcase}.
- The aliases: `@core/*`, `@modules/*`, `@shared/*` merged into tsconfig.json.

## conditions of entry you must honor
- A bootstrapped workspace exists (angular.json + src/main.ts). If not → do NOT propose; report.
- Instance name kebab-case; nothing beyond layout is created here (source-layout rule).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.