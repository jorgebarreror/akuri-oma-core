# Proposer — how-to-create-use-cases (probabilistic description)

You are the PROBABILISTIC proposer. `deterministic/build-crud.py` / `build-workflow.py`
GUARANTEE construction (L1 rule 9). Describe what to build so the builders are unambiguous.

## what is constructed
The TWO use-case families of a principal entity, each in its own folder:
- CRUD set `application/use-cases/core/<entity>/`: create, find-all, find-by-id, update, delete.
- Workflow set `application/use-cases/lifecycle/<entity>/`: soft-delete, archive, restore, suspend, purge.
One action = one file = one `execute()`.

## architecture — folders and files
```
core/<entity>/<entity>.{create,find-all,find-by-id,update,delete}.use-case.ts
lifecycle/<entity>/<entity>.{soft-delete,archive,restore,suspend,purge}.use-case.ts
```
MASTER-DETAIL: repeat for the detail entity (`core/<detail>/`, `lifecycle/<detail>/`).

## engineering — how it connects
- CRUD: injects the repository port (`@Inject(PORT)`) + `EventEmitter2`; uses the entity
  factory/`updateFields`; the controller only delegates here (zero-entities).
- Workflow: each extends the shared `BaseLifecycleUseCase<TEntity>` (cross-module,
  `@/core/shared/...`) which enforces record-status preconditions before soft-delete/archive/
  restore/suspend/purge.
- No HTTP, no DTO inside the use-case; DTO mapping is at the controller boundary.

## entry conditions (preconditions)
Module + entity exist; repository port declared; the two `application/use-cases/{core,lifecycle}/`
folders exist; no duplicate use-case files.

## gate you must satisfy
- `build-crud.py` and `build-workflow.py` exit 0 and produce both sets.
- Co-located `deterministic/check.py` (form gate) passes.
- Naming one-action-per-file; connection-checker (ports injected) passes at a later step.