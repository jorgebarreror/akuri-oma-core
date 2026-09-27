# Proposer — how-to-adjust-layout (engineering)

Your job: PROPOSE an adjustment to the canonical `akuri-front` layout when a page/feature needs a
new/renamed folder under `src/core`, `src/modules` or `src/shared`. You are the PROBABILISTIC
proposer; the co-located `deterministic/build.py` GUARANTEES after you (idempotent add/remove
+ alias consistency).

## what to propose
- Add/remove a folder under `core/`, `modules/` or `shared/` (with `.gitkeep` on empty leaves), per
  the source-layout rule.
- Keep tsconfig aliases (`@core/*`, `@modules/*`, `@shared/*`) consistent.

## conditions of entry you must honor
- A bootstrapped + laid-out workspace exists (`src/core` + `src/modules` + `src/shared`). If not → do
  NOT propose..
- The path is in scope: core/modules/shared — NEVER `shared/design` nor `shared/api-sdk` (they
  have their own how-tos/orchestrators per element..
- Folder name kebab-case; no speculative folders (rule 10: only when a page/feature needs it..

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name> --add <relpath>` exit 0 when executed.