---
file: how-to-create-use-cases.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CREATE_USE_CASES
summary: Produce both use-case sets that drive an entity's CRUD (core) and its lifecycle/workflow
---

# How-To — Create the Two Use-Case Sets (CRUD + Workflow)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce both use-case sets that drive an entity's CRUD (core) and its lifecycle/workflow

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/how-tos/how-to-create-use-cases/how-to-create-use-cases.md
> Constructs: the TWO use-case families of a principal entity, EACH IN ITS OWN FOLDER:
>   - CRUD set:     `application/use-cases/core/<entity>/`     (create, find-all, find-by-id, update, delete)
>   - Workflow set: `application/use-cases/lifecycle/<entity>/` (soft-delete, archive, restore, suspend, purge)
> This is a CONSTRUCTOR (probabilistic description + deterministic builders).

## purpose
Produce both use-case sets that drive an entity's CRUD (core) and its lifecycle/workflow
(lifecycle). Each use-case is ONE action, ONE file, with an `execute()` method; 100% of business
logic lives in the use-case, never in the controller. Each set is a first-class folder so CRUD and
workflow stay separated (rule crud-workflow-sets).

## architecture (what to build)

```
application/use-cases/
├── core/<entity>/
│   ├── <entity>.create.use-case.ts
│   ├── <entity>.find-all.use-case.ts
│   ├── <entity>.find-by-id.use-case.ts
│   ├── <entity>.update.use-case.ts
│   └── <entity>.delete.use-case.ts
└── lifecycle/<entity>/
    ├── <entity>.soft-delete.use-case.ts
    ├── <entity>.archive.use-case.ts
    ├── <entity>.restore.use-case.ts
    ├── <entity>.suspend.use-case.ts
    └── <entity>.purge.use-case.ts
```
Naming: `<entity>.<action>.use-case.ts` (or `<action>-<entity>.use-case.ts` — pick ONE, keep it
consistent). One action, one file. Bilingual header `//en://es:`.

- **CRUD (core)** each ends with `execute(...)`, injects its repository port via `@Inject(PORT)`
  + `@Injectable()`, and uses the entity factory/transitions. Example (create):
  `TransactionRecord.create(...)` -> `repo.save(record, userId)` -> `eventEmitter.emit(...)`.
- **Workflow (lifecycle)** each extends the shared `BaseLifecycleUseCase<TEntity>` (real:
  `@/core/shared/application/use-cases/base-lifecycle.use-case`), which implements soft-delete /
  archive / restore / suspend / purge with record-status preconditions. A lifecycle use-case that
  ONLY does the standard five is a ~10-line subclass (eliminates ~108 near-identical files).

## engineering (how it connects, at this level)
- CRUD use-cases connect: entity (domain) <-> repository port (domain/ports) <-> event emitter.
  They are the ONLY place business logic runs; the controller just delegates to them (zero-entities).
- Workflow use-cases connect: entity <-> the shared `BaseLifecycleUseCase` (cross-module, from
  `@/core/shared`) <-> repository port. They enforce the record-status precondition before mutating.
- Both sets inject their dependencies via constructor (ports by Symbol token). No HTTP, no DTO in
  the use-case; DTO mapping happens at the controller boundary.
- MASTER-DETAIL: a detail entity gets its OWN core + lifecycle sets under the SAME module
  (`core/<detail>/`, `lifecycle/<detail>/`), referencing the master by foreign-key.

## preconditions (ALL must hold — else this does NOT run)
- A module exists, and the entity exists (how-to-create-entity) with its repository port declared. — MUST
- The two folders `application/use-cases/core/` and `application/use-cases/lifecycle/` exist (scaffold). — MUST
- No use-case with that action+entity already exists. — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build-crud.py --module-dir <abs> --entity <Name> [--detail <Detail>]`
   -> creates the CRUD (core) set.
2. Run:
   `python3 deterministic/build-workflow.py --module-dir <abs> --entity <Name> [--detail <Detail>]`
   -> creates the Workflow (lifecycle) set. Without `--detail`, both operate on the master only;
   with `--detail <Detail>` a detail set is generated too.
3. Verify all files present, one action per file, each with `execute()`.
4. Manually fill the business logic inside each `execute()` (the builder scaffolds the shell +
   standard logic; per-feature rules are authored by the developer vs the feature spec).

## gate — architecture → engineering → functionality
- Architecture (structure-checker): one use-case dir per action under `core/` and `lifecycle/`;
  naming matches `<entity>.<action>.use-case.ts`; one action per file.
- Engineering (connection-checker): every declared port is injected; no dangling reference;
  lifecycle ones extend `BaseLifecycleUseCase`.
- Functionality (behavior-gate): the unit tests (how-to-create-test) pass for each set.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
