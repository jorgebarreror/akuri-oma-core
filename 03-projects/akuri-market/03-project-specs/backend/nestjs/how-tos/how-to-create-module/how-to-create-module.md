---
file: how-to-create-module.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CREATE_MODULE
summary: Produce a complete, wiring-proven OMA module skeleton so it is not a dead shell: it compiles,
---

# How-To — Create a Module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce a complete, wiring-proven OMA module skeleton so it is not a dead shell: it compiles,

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/how-tos/how-to-create-module/how-to-create-module.md
> Constructs: `modules/<supradomain>/<name>/` — the complete OMA module skeleton + the minimal
> module/controller + wiring into the instance's `app.module.ts`.
> This how-to is a **CONSTRUCTOR** (it builds, not just describes). It carries BOTH methods of
> L1 rule 9: the probabilistic description (what to build + how it connects) and the
> deterministic builder (a script that does the work the SAME way every time).
> Lifecycle: a module is first **scaffolded** here, then **populated** (how-to-populate-module),
> progressively, never over-added.

## purpose
Produce a complete, wiring-proven OMA module skeleton so it is not a dead shell: it compiles,
is registered in the app, and serves ONE endpoint. The empty architecture folders carry `.gitkeep`
so they survive git (git does not track empty directories).

## architecture (what to build — the skeleton)
A module at `modules/<supradomain>/<name>/` has these folders (ea. with a `.gitkeep`):

```
domain/entities  domain/errors  domain/events  domain/enums  domain/types  domain/ports
application/use-cases
infrastructure/http/controllers  infrastructure/http/dto
__tests__/unit  __tests__/e2e
docs/en  docs/es
```
Files produced: `<name>.module.ts` (declares the controller), 
`infrastructure/http/controllers/<name>.controller.ts` (minimal `GET /<name>` -> `{ ok: true, module: '<name>' }`).

## engineering (how it connects — at this level)
- The module is wired into the instance's `src/app.module.ts`: an `import { <Name>Module } ...`
  plus the module listed in `AppModule.imports`. This is the ONLY connection a scaffolded module
  makes (cross-module / rule 10: nothing beyond scope; entity, use-case, port and dto wiring come
  in later how-tos).
- The controller is declared in `<name>.module.ts` `controllers: []`.

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- An instance exists and is bootable (`02-instance-pool` + `src/main.ts` present). — MUST
- `--instance`, `--module-name` (kebab) , `--supradomain` (one of the 9) are known and valid. — MUST
- The module does NOT already exist at that path (or running in repair mode on an existing one). — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --instance <inst> --module-name <name> --supradomain <group>`.
   It creates the skeleton folders + `.gitkeep`, `<name>.module.ts`, the controller, and wires
   `app.module.ts` — always the same, idempotent, non-destructive.
2. Verify the result against the skeleton above (folders + files present).
3. Build + boot: `npm run build` (RC=0) and probe `GET /<name>` -> `{ ok: true, module: '<name>' }`.

## gate (engineering gate)
- The deterministic builder exits 0 (it verifies instance/name/supradomain, never guesses).
- `npm run build` RC=0, and the running server answers `GET /<name>` with the fixed payload.
- Behavior-gate (tests) is NOT this how-to; it belongs to how-to-create-test (a use-case must exist).

## how it is invoked (orchestrator role)
This is the "create-module" STEP of `orchestrate-create-module`. The orchestrator is a SEQUENTIAL
LIST of steps; THIS how-to is the step that actually builds the module. The orchestrator asks the
Socratic conditions of entry, then invokes this how-to (the builder).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
