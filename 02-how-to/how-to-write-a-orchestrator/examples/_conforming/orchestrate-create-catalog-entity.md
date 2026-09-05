# Orchestrator — Create principal Catalog entity (NestJS)

> File: examples/_conforming/orchestrate-create-catalog-entity.md
> Produced by: `how-to-write-a-orchestrator.template.md`
> Level: L4 (per-technology, nestjs) — a filled, gate-passing example of an authored orchestrator.

Fill this form to produce a conforming orchestrator artifact.

## Fields

1. **topic-name** — `orchestrate-create-catalog-entity`.
   - The orchestrator that assembles a complete principal entity `catalog` in the NestJS backend.
2. **kind** — `orchestrator`.
   - This form authors an orchestrator (assembles composite action), not an atomic how-to.
3. **target-technology** — `nestjs`.
   - Governs the `invesnetwork-backend` NestJS instance (L4).
4. **composite-artifact** — a complete principal entity `catalog` in `src/modules/core-services/catalogs/`.
   - entity + standard CRUD + standard workflow + ports + adapters + use-cases + controllers + tests + swagger + documentation.
5. **preconditions** — the ordered conditions that MUST hold before each step.
   - The NestJS instance exists with `src/{core, modules, shared}` (an orchestrator for this module may only run after the instance how-to).
   - No use case without a module.
   - No ports/adapters without a domain contract (entity/interfaces).
   - No controller without a use case.
   - No swagger without controllers.
   - No documentation until the module is complete in all its phases.
6. **ordered-invocation** — the canonical sequence of atomic how-tos called.
   - `how-to-create-nestjs-instance` (instance base) → `how-to-create-module` (catalogs module) → `how-to-create-entity` (catalog entity + interfaces) → `how-to-create-standard-crud` → `how-to-create-standard-workflow` → `how-to-create-ports-adapters` → `how-to-create-use-case` (core upsert/delete; lifecycle set) → `how-to-create-controller-endpoints` → `how-to-create-unit-tests` → `how-to-configure-swagger` → `how-to-document-module`.
7. **governing-rules-per-step** — the L4-rules bundled with each step.
   - naming, imports, code-docs, dual-status (record_status/workflow_status), soft-delete, no-put (PATCH), hexagonal (domain/application/infrastructure), cross-module (ports/tokens) — each step runs within these invariants.
8. **deterministic-checker** — what the co-located `deterministic/check.py` enforces.
   - preconditions + ordered-invocation + governing-rules-per-step present and non-empty; header; no placeholders; exit 0 PASS / 1 FAIL.
9. **probabilistic-proposer** — the instruction `probabilistic/propose.md` gives.
   - derive the ordered invocation from the entity's needs, then gate on the checker.
10. **barrel-entry** — the one-line row this adds to the instance's `orchestrators/README.md`.
    - `| orchestrate-create-catalog-entity | a complete principal catalog entity (CRUD + workflow + ports + controllers + tests + swagger + docs) | construction |`
11. **socratic-negotiation** — Socratic agent; aborts on invalid/missing conditions (golden rule).
    - ASK which instance (valid set: invesback, invesnetwork-backend) and which supradomain/entity;
      accept ONLY valid options; any invalid or missing answer → ABORT (exit 1). Never invent/assume.

## Deterministic gate
- run `deterministic/check.py <authored-orchestrator>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).