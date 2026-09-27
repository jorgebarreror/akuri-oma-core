---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: You are the PROBABILISTIC proposer. `deterministic/build.py` GUARANTEES construction.
---

# Proposer — how-to-create-test (probabilistic description)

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
Describe the tests so the builder is unambiguous.

## what is constructed
Unit tests for BOTH use-case sets (core CRUD + lifecycle workflow), CO-LOCATED with each
use-case (law of proximity): a spec lives in the SAME directory as the use-case it tests.
Mock the ports only, never branch on isMock in the code under test.

## architecture — folders and files
```
application/use-cases/
├── core/{entity}/{entity}.{create,find-all,find-by-id,update,delete}.use-case.ts
│                        (each with its co-located {entity}.<action>.use-case.spec.ts)
└── lifecycle/{entity}/{entity}.{soft-delete,archive,restore,suspend,purge}.use-case.ts
                        (each with its co-located {entity}.<action>.use-case.spec.ts)
```
MASTER-DETAIL: detail gets its own specs. No `application/test/` folder.

## engineering — how it connects
- The spec imports its use-case RELATIVELY (`./<entity>.<action>.use-case`), same folder.
- Construct the use-case DIRECTLY with mocked ports (mockRepo = { save, findById, ... }, mockEmitter = { emit }).
- `beforeEach(() => jest.clearAllMocks())`.
- Assert: happy path (repo called with expected args + mapped result), not-found throws the domain
  error, and repo rejection propagates.

## entry conditions (preconditions)
Use-case sets exist in `application/use-cases/{core,lifecycle}/` to test; no existing same-target
test (no co-located spec already present); no isMock branching.

## gate you must satisfy
- `deterministic/build.py --module-dir <abs> --entity <Name> [--detail <Detail>]` exits 0 and
  produced the scaffolding.
- Co-located `deterministic/check.py` (form gate) passes.
- Behavior-gate: the test suite passes when run (the real acceptance).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
