# Proposer — crud-workflow-sets (probabilistic)

A principal entity's use-cases are TWO sets, each in its own folder. Your job: propose how the
AI splits them.

## what to guarantee
- CRUD set `application/use-cases/core/<entity>/`: create, find-all, find-by-id, update, delete.
- Workflow set `application/use-cases/lifecycle/<entity>/`: soft-delete, archive, restore,
  suspend, purge.
- One action = one file = one `execute()`; core and lifecycle never mix.
- Lifecycle use-cases extend the shared `BaseLifecycleUseCase<TEntity>` for the standard five;
  extra business transitions go in `subdomain/`.

## gate
`deterministic/check-crud-workflow-sets.py <rule.md>` exit 0.