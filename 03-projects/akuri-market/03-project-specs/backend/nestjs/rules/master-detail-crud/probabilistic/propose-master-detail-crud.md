# Proposer — master-detail-crud (probabilistic)

A principal entity with a detail is TWO entities; detail CRUD is nested under the master.
Your job: propose how the AI models a master-detail (e.g. invoice + invoice-item).

## what to guarantee
- Two entity files/classes in `domain/entities/`; the detail references the master by foreign-key
  (e.g. `invoiceId`), never an object graph.
- Detail use-cases in their own `core/<detail>/` + `lifecycle/<detail>/` folders; the detail
  operation first validates the master exists (throws `{Master}NotFoundError`).
- Detail endpoints nested under the master route (`/:id/items`).
- The detail is never a standalone top-level resource.

## status-ownership (ask, never assume)
For a master-detail, PROPOSE the mode per axis and have it approved before building:
- `recordStatus`: `independent` (default) | `inherited` — if inherited, the detail keeps its status
  column but syncs from the master and declares NO lifecycle methods.
- `workflowStatus`: `independent` (default) | `inherited` — if inherited, the detail mirrors the
  master's workflow and declares NO `canX()`/`x()` transitions of its own.
The two axes combine freely. Default is `independent`; inherited only on explicit approval.

## gate
`deterministic/check-master-detail-crud.py <rule.md>` exit 0.