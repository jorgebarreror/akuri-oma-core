---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: You are the PROBABILISTIC proposer. `deterministic/build.py` GUARANTEES construction.
---

# Proposer — how-to-create-e2e-test (probabilistic description)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: You are the PROBABILISTIC proposer. `deterministic/build.py` GUARANTEES construction.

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

WRITE INFO: You are the PROBABILISTIC proposer. `deterministic/build.py` GUARANTEES construction.
Describe the e2e test so the builder is unambiguous.

## what is constructed
The HTTP behavior-gate of ONE module over a REAL Nest application: `test/<module>.e2e-spec.ts`
plus the STANDARDIZED data home `test/fixtures/<module>.fixtures.ts`. Frontend NEVER involved.

## definition
- E2E proves the contract: HTTP request in → validated DTO → use-case → response out, over the
  real controllers/use-cases. Unit tests (how-to-create-test) prove application-layer behavior
  with mocked ports; e2e proves the HTTP boundary with real wiring.
- The same bodies must be provable with curl/Swagger: backend e2e green is a PRECONDITION for any
  frontend e2e (the frontend consumes this exact contract).

## architecture — where the tests and their DATA live (standardized)
```
test/
├── <module>.e2e-spec.ts         (CANONICAL spec location — NOT src/modules/**/__tests__/e2e)
└── fixtures/<module>.fixtures.ts (STANDARDIZED HOME for any data a test requires)
```
- `test/fixtures/<module>.fixtures.ts` holds EVERY deterministic record the test needs but does
  not create itself (parents, join records, fixed ids). Factories return FRESH objects per call.
- Legacy `__tests__/e2e/` skeleton dirs are NOT used for runnable specs (jest-e2e.json
  `rootDir "."` + `testRegex ".e2e-spec.ts$"`).

## engineering — determinism and isolation
- `beforeAll`: `Test.createTestingModule({ imports: [<Module>] })`, then OVERRIDE every persistent
  port token to its in-memory test adapter:
  `.overrideProvider(PORT).useClass(InMemoryAdapter)` — use-cases/controllers stay real, the
  persistence boundary is swapped (fresh per suite, NEVER writes prisma/dev.db).
- Wire the same global transport as the app: `ValidationPipe({whitelist,transform})` +
  `DomainErrorFilter` (NOT_FOUND→404, VALIDATION_ERROR→400, CONFLICT→409, FORBIDDEN→403).
- `afterAll`: `app.close()`.

## gate you must satisfy
- `deterministic/build.py --module-dir <abs> --module-name <kebab> --entity <E>... --overrides
  "TOKEN=AdapterClass=importPath;..."` exits 0 and produced both files at canonical locations.
- Co-located `deterministic/check.py` (form gate) passes.
- Behavior-gate: `npm run test:e2e` passes (filter per module: `npm run test:e2e -- <module>`),
  and the same request/response is verifiable via curl/Swagger on the running server.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
