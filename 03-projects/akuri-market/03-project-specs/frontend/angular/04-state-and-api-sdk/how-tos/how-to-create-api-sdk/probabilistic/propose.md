# Proposer — how-to-create-api-sdk (architecture)

Your job: PROPOSE the api-sdk SKELETON for `akuri-front`. You are the PROBABILISTIC proposer; the
co-located `deterministic/build.py` GUARANTEES after you (idempotent skeleton creation).

## what to propose
- `orval.config.ts` at `src/shared/api-sdk/` declaring input
  `http://localhost:3000/api-json` (akuri-back OpenAPI JSON) and output `./generated`.
- `generated/.gitkeep` placeholder + `index.ts` barrel stub.
- This is PHASE A (architecture) ONLY: do NOT run orval, do NOT probe the backend, do NOT install
  deps here.

## conditions of entry you must honor
- A bootstrapped + laid-out workspace exists (`src/shared/api-sdk/` present). If not → do NOT
  propose.
- The api-sdk is the ONLY backend contact (api-sdk-only-contact rule); the generated client will
  be whitelisted (canonical-files), never hand-edited.
- The real generation is the ENGINEERING of `how-to-populate-api-sdk` (skeleton-vs-population rule).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.