---
file: how-to-create-test.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CREATE_TEST
summary: use-cases. Following the real pattern (payments/*.spec.ts): a real mock is created ONLY for the
---

# How-To — Create Unit Tests (CRUD + workflow)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: use-cases. Following the real pattern (payments/*.spec.ts): a real mock is created ONLY for the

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/how-tos/how-to-create-test/how-to-create-test.md
> Constructs: unit tests co-located with the use-cases they test — each `*.spec.ts` lives in the
> SAME directory as its `*.use-case.ts` (law of proximity). No `application/test/` folder.
> This is a CONSTRUCTOR (probabilistic description + deterministic/build.py).

## purpose
WRITE INFO: the unit tests that are the BEHAVIOR-GATE (rule 9) for the entity's CRUD and workflow
use-cases. Following the real pattern (payments/*.spec.ts): a real mock is created ONLY for the
use-case's ports; the code under test never branches on `isMock`. Both sets are tested: core
(create/find/update/delete) and lifecycle (soft-delete/archive/restore/suspend/purge).

## architecture (what to build)
```
application/use-cases/
├── core/{entity}/
│   ├── {entity}.create.use-case.ts
│   ├── {entity}.create.use-case.spec.ts
│   ├── {entity}.find-all.use-case.ts
│   ├── {entity}.find-all.use-case.spec.ts
│   ├── {entity}.find-by-id.use-case.ts
│   ├── {entity}.find-by-id.use-case.spec.ts
│   ├── {entity}.update.use-case.ts
│   ├── {entity}.update.use-case.spec.ts
│   ├── {entity}.delete.use-case.ts
│   └── {entity}.delete.use-case.spec.ts
└── lifecycle/{entity}/
    ├── {entity}.{soft-delete,archive,restore,suspend,purge}.use-case.ts
    └── {entity}.{soft-delete,archive,restore,suspend,purge}.use-case.spec.ts
```
Each spec sits in the SAME directory as the use-case it tests (law of proximity: the test lives
where the tested file lives). It:
- `describe('<Entity><Action>UseCase', ...)`, instantiates the use-case with a mock port
  (`mockRepo = { save: jest.fn(), findById: jest.fn(), ... }`) and a mock event emitter.
- `beforeEach(() => jest.clearAllMocks())`.
- Standard: given inputs -> expects repo called with the right args + return mapped correctly.
- Edge: not-found throws the domain error; repo rejection propagates.

## engineering (how it connects, at this level)
- The test constructs the use-case DIRECTLY with mocked ports (no Nest DI needed for unit tests).
- It tests the USE-CASE's logic (behavior), not framework wiring.
- A test targets one use-case file; naming `<entity>.<action>.use-case.spec.ts`, CO-LOCATED next
  to its `<entity>.<action>.use-case.ts` (same directory — law of proximity).
- MASTER-DETAIL: detail use-cases get their own specs (core/detail + lifecycle/detail).

## preconditions (ALL must hold — else this does NOT run)
- The use-case sets exist in `application/use-cases/{core,lifecycle}/` (how-to-create-use-cases)
  — you test what exists. — MUST
- NO test with that target already exists (co-located spec next to the use-case). — MUST
- No `isMock` branching in the code under test. — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --module-dir <abs> --entity <Name> [--detail <Detail>]`
   -> creates the `.spec.ts` scaffolding for both sets (core + lifecycle).
2. Fill each spec's assertions: happy path (repo called with expected args + result), not-found
   (use-case throws its domain error), and repo-error propagation.
3. Run `npm test` (or `pnpm test`) — all must pass (behavior-gate).

## gate — behavior-gate (functionality)
Run the test suite; it must pass. This is the deterministic behavior-gate for the use-cases
(rule 9): the system produces predictable results for given inputs. Order fixed:
architecture (structure-checker) -> engineering (connection-checker) -> behavior (test).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
