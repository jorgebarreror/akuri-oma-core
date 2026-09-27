# Proposer — how-to-populate-api-sdk (engineering)

Your job: PROPOSE the REAL api-sdk generation for `akuri-front` (orval from the akuri-back OpenAPI).
You are the PROBABILISTIC proposer; the co-located `deterministic/build.py` GUARANTEES after you
(backend probe → orval run → generated client).

## what to propose
- Running `orval` from the existing `orval.config.ts` (created by `how-to-create-api-sdk`).
- Generated typed client under `src/shared/api-sdk/generated/` (never hand-edited).
- Ensuring orval devDep (^8), matching the backend/orval L3 tech-stack.

## conditions of entry you must honor
- The api-sdk SKELETON exists (`orval.config.ts` + `index.ts`). If not → do NOT propose; report
  that how-to-create-api-sdk must run first.
- akuri-back is RUNNING and the OpenAPI JSON is reachable; unreachable → report
  BACKEND-UNREACHABLE, do NOT generate.
- The api-sdk is the ONLY backend contact (api-sdk-only-contact rule); the generated client is
  whitelisted (canonical-files).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.