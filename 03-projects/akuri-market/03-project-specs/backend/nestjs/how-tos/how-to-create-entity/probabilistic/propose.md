# Proposer — how-to-create-entity (probabilistic description)

You are the PROBABILISTIC proposer. The co-located `deterministic/build.py`
GUARANTEES construction (L1 rule 9). Your job: DESCRIBE the entity to be built
precisely so the builder can construct it unambiguously. When in doubt, run the
builder; never improvise the domain shape.

## what is constructed
A pure domain entity class at `domain/entities/{entity}.entity.ts` that mirrors the
persistence definition. MASTER-DETAIL: a principal entity may add a detail entity in the
same folder with a foreign-key to its master.

## architecture — folders and files
- `domain/entities/{entity}.entity.ts` (or `{detail}.entity.ts` for a detail).
- `domain/enums/{entity}.workflow-status.enum.ts` (DRAFT / IN_PROGRESS / COMPLETED / CANCELLED skeleton,
  extend per feature).
- Class `{Entity}` fields mirror the DB columns: `id`, business fields, `createdAt`, `updatedAt`;
  a detail adds the foreign-key field to its master (e.g. `invoiceId`).

## engineering — how it connects (at this level)
- Depends ONLY on domain types: `RecordStatus` (shared contracts) + its own workflow-status enum.
- NO framework, NO HTTP, NO Data Connect (rule domain-pure).
- Factory `static create(props)` defaults to DRAFT + ACTIVE, `randomUUID()` id.
- Immutable transitions via private `clone()`; workflow `canX()/x()`; lifecycle
  `softDelete()/archive()/restore()/suspend()` — each returns a NEW instance.
- DB mapping (GQL camelCase -> column snake_case) is owned by the persistence layer, NOT the entity.

## entry conditions (preconditions)
Module exists; entity required by a declared feature; no same-name entity already in the module;
workflow-status enum available (or to be created).

## gate you must satisfy
- `deterministic/build.py --module-dir <abs> --entity <Name> [--detail <Detail> --detail-fk <fk>]`
  exits 0 and produced the file(s).
- The co-located `deterministic/check.py` (form gate) passes.
- Result is domain-pure and dual-status (verified by the structure-checker at a later step).