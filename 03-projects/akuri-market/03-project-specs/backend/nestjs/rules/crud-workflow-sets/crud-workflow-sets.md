# Rule — crud-workflow-sets

> File: 03-project-specs/backend/nestjs/rules/crud-workflow-sets/crud-workflow-sets.md
> Level: L4 (per-technology) · Gate: structure-checker + connection-checker · Kind: rule (invariant)

A principal entity's use-cases are organized in TWO distinct sets, each in its OWN folder. — MUST

- CRUD set in `application/use-cases/core/<entity>/`: create, find-all, find-by-id, update, delete.
- Workflow set in `application/use-cases/lifecycle/<entity>/`: soft-delete, archive, restore,
  suspend, purge (the lifecycle/recordStatus operations).
- One action = one file = one `execute()`. `core/` and `lifecycle/` are ALWAYS separate; a CRUD
  action never lives in the lifecycle folder and vice-versa. — MUST
- The lifecycle use-cases extend the shared `BaseLifecycleUseCase<TEntity>` when they are the
  standard five (eliminating near-identical files); a workflow with additional business transitions
  is added in the entity's `subdomain/` folder, not mixed into lifecycle. — MUST