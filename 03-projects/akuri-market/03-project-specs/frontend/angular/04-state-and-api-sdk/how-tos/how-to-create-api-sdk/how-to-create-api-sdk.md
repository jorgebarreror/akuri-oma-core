# How-To — Create Api-SDK (architecture / skeleton)

> File: 03-project-specs/frontend/angular/04-state-and-api-sdk/how-tos/how-to-create-api-sdk/how-to-create-api-sdk.md
> Constructs: the `src/shared/api-sdk` SKELETON — `orval.config.ts` (declares input: akuri-back
> OpenAPI JSON, output: generated/), a `generated/` placeholder folder and an `index.ts` barrel
> stub. PHASE A ONLY (architecture): the real orval generation is the ENGINEERING of
> `how-to-populate-api-sdk`.
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: STEP 7 of `orchestrate-create-angular-instance` (after design-system + showcase).

## purpose
Produce the api-sdk home so pages know where the typed client lives and the contract wiring is
declared — WITHOUT generating anything yet. Generation is a separate, element-specific populate
step (skeleton-vs-population rule).

## architecture (what to build — the skeleton)
```
src/shared/api-sdk/
  orval.config.ts       # input: <--url> (akuri-back OpenAPI JSON — input data, never defaulted)
                        # output: ./generated  (declared, NOT generated here)
  generated/.gitkeep    # placeholder — the orval output lands here in populate
  index.ts              # barrel stub re-exporting ./generated (empty until populate)
```

## engineering (how it connects — at this level)
- Input contract: the akuri-back OpenAPI JSON at the `--url` INPUT (same source the
  backend serves via Swagger. — MUST (declared in config)
- Output target: `src/shared/api-sdk/generated`; the `index.ts` re-exports it. — MUST (stub)
- Only the api-sdk talks to akuri-back. Pages import the SDK; no raw `HttpClient` in pages
  (api-sdk-only-contact rule). — MUST
- The generated client is whitelisted in canonical-files (never hand-edited). — MUST
- `orval` (^8) is the generator, matching the L3 tech-stack `backend/orval`. — MUST
- THIS how-to does NOT run orval and does NOT probe the backend (that is how-to-populate-api-sdk). — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- A bootstrapped + laid-out workspace exists (angular.json + `src/shared/api-sdk/` present). — MUST
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell>`.
   It creates `orval.config.ts` (declaring the contract wiring), the `generated/.gitkeep`
   placeholder and the `index.ts` stub — idempotent, non-destructive. It does NOT run orval.
2. Verify: orval.config.ts + generated/ placeholder + index.ts stub present.
3. `npm run build` (RC=0) — the skeleton compiles (empty barrel is valid).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies root/instance, never guesses).
- `npm run build` RC=0.
- The GENERATED client (real callable SDK) is NOT this how-to; it is the engineering gate of
  `how-to-populate-api-sdk`.

## how it is invoked (orchestrator role)
This is the "create api-sdk skeleton" STEP of `orchestrate-create-angular-instance` (Phase A).
`orchestrate-create-<element>`/`how-to-populate-api-sdk` later performs the engineering (Phase B).