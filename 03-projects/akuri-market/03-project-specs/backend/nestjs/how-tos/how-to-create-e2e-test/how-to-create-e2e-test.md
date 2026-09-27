---
file: how-to-create-e2e-test.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CREATE_E2E_TEST
summary: E2E proves the endpoints perform the **request and response correctly**: an HTTP call in →
---

# How-To — Create an E2E Test (HTTP request/response behavior)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: E2E proves the endpoints perform the **request and response correctly**: an HTTP call in →

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > File: 03-project-specs/backend/nestjs/how-tos/how-to-create-e2e-test/how-to-create-e2e-test.md
> Constructs: `test/<module>.e2e-spec.ts` + `test/fixtures/<module>.fixtures.ts` — the HTTP
> behavior-gate over a REAL Nest app, frontend NOT involved.
> This is a CONSTRUCTOR (probabilistic description + deterministic/build.py).

## purpose
E2E proves the endpoints perform the **request and response correctly**: an HTTP call in →
validated DTO → use-case → mapped response out. It runs against a REAL Nest application
(`Test.createTestingModule` + `app.init()`), over the module's real controllers/use-cases, and
**never involves the frontend**. A backend e2e MUST be green (and equivalently provable via
curl/Swagger) BEFORE any frontend e2e is written (the frontend e2e feeds on the same contract).

## definition (why it is NOT a unit test)
- **Unit** (how-to-create-test): the use-case in isolation with mocked ports — behavior of the
  application layer only.
- **E2E (this how-to)**: the HTTP boundary — real ValidationPipe, real DomainErrorFilter, real
  controller wiring, real use-case chain. It asserts `statusCode + body` for the public contract.
- Not in scope here: DB schema migrations, external services (Firebase/Payments), UI. If the test
  needs external state, it is SEEDED deterministically (see fixtures) or the port is stubbed.

## architecture — the canonical storage locations (ambiguity resolved)
Two standardized homes exist for module tests. The skeleton's `__tests__/e2e/` folders only hold
`.gitkeep` and are **NOT used** for runnable specs (jest-e2e.json: `rootDir "."`, `testRegex
".e2e-spec.ts$"`); their presence is legacy from the generic module skeleton.

```
test/                          # CANONICAL — every module's e2e + its data
├── <module>.e2e-spec.ts       # one spec per module, named after the module (kebab)
├── fixtures/
│   └── <module>.fixtures.ts   # STANDARDIZED HOME for any data a test requires
└── jest-e2e.json              # jest config (fixed, exists)
```

- **`test/<module>.e2e-spec.ts`** — the HTTP behavior spec for ONE module.
- **`test/fixtures/<module>.fixtures.ts`** — **the standardized place where test data lives.**
  ANY data a test needs that is not produced by the test itself (a parent/join record, a plan to
  attach a subscription, a fixed client id) MUST be a deterministic factory/constant here. A test
  never invents inline constants for shared/fixture data. Each factory returns FRESH objects per
  call (no cross-test mutation).

## engineering — determinism and isolation (fixes the invoice precedent gap)
The module under test must run DETERMINISTICALLY and MUST NOT write to the operational sandbox DB
(`prisma/dev.db`) or any real engine. In the sandbox this means:
- Build the testing module from the module's real `{Module}`.
- **Override every persistent port token** with its in-memory test adapter, FRESH per suite:
  ```
  const moduleFixture = await Test.createTestingModule({ imports: [<Module>] })
    .overrideProvider(PORT_TOKEN_A).useClass(InMemoryA)
    .overrideProvider(PORT_TOKEN_B).useClass(InMemoryB)
    .compile();
  ```
  Use-cases/controllers are real; only the persistence boundary is swapped (same contract the
  production adapter implements). This is exactly how the unit test mocks the port — at the app level.
- Wire the SAME global transport the real app uses: `ValidationPipe({ whitelist:true,
  transform:true })` + `DomainErrorFilter` (status mapping 400/404/409/…).
- The spec may seed fixture rows directly through the in-memory adapter (via its port methods) —
  never through the API for setup, except when the flow under test IS creation.
- `beforeAll` build the app; `afterAll` close it. One suite per module, fresh per run.

## preconditions (ALL must hold — else this does NOT run)
- The module exists with controllers + use-cases wired (how-to-create-endpoint / populate). — MUST
- The module's unit tests (how-to-create-test) already pass. — MUST
- The in-memory test adapters implementing the module ports exist (how-to-create-ports-adapters). — MUST
- No `test/<module>.e2e-spec.ts` for that module exists yet (idempotence). — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --module-dir <abs> --module-name <kebab> --entity <Entity> --overrides "TOKEN#AdapterClass#importPath;[...]"`
   -> creates `test/fixtures/<module>.fixtures.ts` (deterministic data home) and
      `test/<module>.e2e-spec.ts` (Nest app + port overrides + canonical scaffold of the public
      endpoints: POST/GET/GET:id/PATCH/:id/soft-delete/404, bilingual).
2. Fill each `it` with the module's real contract: the exact request body from its DTOs, the
   response shape from its Response DTOs, and the domain-error codes (400 VALIDATION_ERROR /
   404 NOT_FOUND / 409 CONFLICT) from the error catalog.
3. Move any shared/deterministic data into `test/fixtures/<module>.fixtures.ts` and import it
   (a fixture is NOT inline). Every test that needs data uses the fixture.
4. Run the e2e gate: `npm run test:e2e` (config `./test/jest-e2e.json`); filter per module:
   `npm run test:e2e -- subscriptions`. All must pass.
5. Prove it over the live server with curl/Swagger (same bodies → same statuses). Until this passes
   backend-side, NO frontend e2e is approved (the frontend consumes this exact contract).

## gate — behavior-gate (functionality, HTTP boundary)
- `deterministic/check.py` form-gate + verify that `test/<module>.e2e-spec.ts` and
  `test/fixtures/<module>.fixtures.ts` exist at the canonical locations.
- `npm run test:e2e` passes (this is the real acceptance). Order fixed: the module's architecture
  and engineering gates pass first, then this behavior gate.
- The spec NEVER touches `prisma/dev.db`, external services, or the UI — proven by the port overrides.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
