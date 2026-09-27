# Rule — dual-status

> File: 03-project-specs/backend/nestjs/rules/dual-status/dual-status.md
> Level: L4 (per-technology) · Gate: structure-checker + test · Kind: rule (invariant)

A record's state is TWO orthogonal axes, never conflated into one field:

- **recordStatus** — register lifecycle (structural, business-agnostic). Values `ACTIVE | INACTIVE | DELETED | ARCHIVED`.
- **workflowStatus** — business process state (flow-dependent): `DRAFT | IN_PROGRESS | PENDING | COMPLETED | ...`.

A record can be ACTIVE at register level while IN_PROGRESS at flow level (or ARCHIVED + COMPLETED).
Bare `status` is forbidden as a public name. — MUST

Workflow transitions are IMMUTABLE state machines on the domain entity: each transition is a pair
`canX()` (guard, returns boolean) + `x()` (returns a NEW entity instance via `clone()`), and a
transition is only legal from a defined source state. `recordStatus` lifecycle ops
(`softDelete/archive/restore/suspend`) likewise return a new instance. An entity never mutates in
place. — MUST