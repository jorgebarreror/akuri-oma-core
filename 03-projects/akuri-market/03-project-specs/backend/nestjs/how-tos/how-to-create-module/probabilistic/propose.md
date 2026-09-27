---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: You are the PROBABILISTIC proposer of this how-to. The co-located
---

# Proposer — how-to-create-module (probabilistic description)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: You are the PROBABILISTIC proposer of this how-to. The co-located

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

WRITE INFO: You are the PROBABILISTIC proposer of this how-to. The co-located
`deterministic/build.py` GUARANTEES the construction afterwards (L1 rule 9:
probabilistic proposes, deterministic guarantees). Your job is to DESCRIBE what
is to be built with enough precision that the deterministic builder can do it
unambiguously — NOT to scatter the structure across memory. When in doubt, run
the builder; do not improvise the skeleton.

## what is being constructed
A complete OMA NestJS module at `src/modules/<supradomain>/<name>/`, registered in the
instance's `app.module.ts`, that compiles and exposes ONE endpoint.

## architecture — folders and files (exact)
Folders (each must contain a `.gitkeep` so they persist in git):
```
domain/entities  domain/errors  domain/events  domain/enums  domain/types  domain/ports
application/use-cases
infrastructure/http/controllers  infrastructure/http/dto
__tests__/unit  __tests__/e2e
docs/en  docs/es
```
Files:
- `<name>.module.ts` — `@Module({ controllers: [<Name>Controller], providers: [] })`, imports the controller.
- `infrastructure/http/controllers/<name>.controller.ts` — `@Controller('<name>')` + `@Get()` returning
  `{ ok: true, module: '<name>' }`.

## engineering — how it connects (at this level)
- The ONLY wiring of a scaffolded module is into the instance `src/app.module.ts`:
  add `import { <Name>Module } from './modules/<supradomain>/<name>/<name>.module';` and list
  `<Name>Module` in `AppModule.imports`. (No cross-module imports; rule 10; entity/use-case/port
  wiring come in later how-tos.)
- The controller is wired inside `<name>.module.ts` (`controllers: [...]`).

## entry conditions you must honor (preconditions)
`--instance` resolves to a real bootable instance (`02-instance-pool`), `--module-name` is
kebab-case and does not already exist, `--supradomain` is one of the 9. If any is missing/invalid,
DO NOT invent it — ABORT and report which condition is wrong.

## gate you must satisfy
- `deterministic/build.py --instance <name> --module-name <name> --supradomain <group>` exits 0.
- `npm run build` exits 0, and `GET /<name>` returns the fixed payload.
- The how-to's co-located `deterministic/check.py` (form gate) passes.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
