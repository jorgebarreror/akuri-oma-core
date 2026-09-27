---
file: how-to-create-entity.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CREATE_ENTITY
summary: Define the domain entity class that mirrors the persistent definition (the table/collection in the
---

# How-To — Create an Entity

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Define the domain entity class that mirrors the persistent definition (the table/collection in the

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/how-tos/how-to-create-entity/how-to-create-entity.md
> Constructs: `domain/entities/{entity}.ts` (pure business data + behavior, zero external deps).
> Supports MASTER-DETAIL: a detail entity is created the same way, one file per entity.
> This is a CONSTRUCTOR: probabilistic description + deterministic builder (build.py).

## purpose
Define the domain entity class that mirrors the persistent definition (the table/collection in the
chosen persistence engine), as a PURE domain object with its own behavior (factory, clone,
workflow transitions, lifecycle). It carries its DB correspondence as `//en://es:` JSDoc.

## architecture (what to build)
A file `domain/entities/{entity}.entity.ts` with:
- Bilingual module header `//en: ... | //es: ...`.
- `import { RecordStatus } from '@/shared/contracts/enums/record-status.enum';` + its workflow-status enum.
- `export class {Entity}` with:
  - readonly fields (mirroring the DB columns: id, business fields, `recordStatus`, `workflowStatus`, createdAt/updatedAt).
  - private `_recordStatus` / `_workflowStatus` with public getters (dual-status, rule).
  - `static create(props)` factory -> DRAFT + ACTIVE defaults, `randomUUID()` id.
  - private `clone(overrides)` helper for immutable transition.
  - workflow transitions `canX()` / `x()` returning a NEW instance (DRAFT -> IN_PROGRESS -> ...).
  - lifecycle `softDelete()/archive()/restore()/suspend()` -> clone with RecordStatus change.
- MASTER-DETAIL: a principal entity may have a DETAIL entity (e.g. `{entity}.item.entity.ts` or
  `{detail}.entity.ts`) in the SAME `domain/entities/` folder. Each entity is its OWN file and class;
  the detail references the master by a foreign-key field (e.g. `invoiceId`), never by object graph.
- DB correspondence: each field mirrors the persistence definition (types per Data Connect/Postgres);
  the mapping (`GQL camelCase -> column snake_case`) is declared in the persistence/how-to, not embedded here.

## engineering (how it connects, at this level)
- The entity depends ONLY on domain types (enums, contracts). No framework, no HTTP, no Data Connect
  (rule domain-pure). It imports the shared `RecordStatus` enum and its own workflow-status enum.
- The entity does NOT know about repositories, controllers, or DTOs. Persistence/HTTP wiring come in
  later how-tos (ports-adapters, endpoint). This keeps the domain free of infrastructure.
- A detail entity is created with the same contract and a foreign-key to its master.

## preconditions (ALL must hold — else this does NOT run)
- A module exists to host the entity (how-to-create-module). — MUST
- The entity is required by a declared feature/functionality. — MUST
- No entity with that name already exists in the module. — MUST
- A workflow-status enum exists (or is declared) for this entity (create it first if missing). — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --module-dir <abs> --entity <Name> [--detail] [--detail-fk <masterField>]`
   It creates `domain/entities/{entity}.entity.ts` (pure class, factory, clone, dual-status,
   workflow transitions skeleton, lifecycle) — always the same, idempotent, non-destructive.
2. For MASTER-DETAIL: run again with `--detail <DetailName> --detail-fk <masterField>` to add the
   detail entity with its foreign-key.
3. status-ownership (master-detail only): pass `--status-record <independent|inherited>` and
   `--status-workflow <independent|inherited>` so the builder shapes the DETAIL axis per the rule
   `master-detail-crud` status-ownership:
   - `independent` → the detail keeps full dual-status (own transitions + lifecycle).
   - `inherited` → the detail keeps its status column but the builder emits NO own workflow
     transitions and/or NO own lifecycle methods for that axis (it mirrors the master).
   The master always keeps both axes fully regardless of mode.
4. Provide the workflow-status enum values that match the feature's business states.
5. Verify: domain-pure (zero external deps) and the status axes match the declared ownership mode.

## gate — architecture → engineering → functionality
- Architecture (structure-checker): the entity is in `domain/entities/`, has `create()`, dual-status
  getters, and (if detail) its foreign-key field; the detail's status axes match the declared
  ownership mode (inherited axes emit no own transitions/lifecycle). Zero framework imports.
- Engineering (connection): depends only on domain types; nothing external.
- Functionality: exercised by the use-case unit tests at a later step (not this how-to).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
