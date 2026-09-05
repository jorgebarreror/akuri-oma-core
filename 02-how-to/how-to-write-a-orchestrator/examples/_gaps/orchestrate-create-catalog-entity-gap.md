# Orchestrator — Create catalog entity (deliberately NON-conforming)

> File: examples/_gaps/orchestrate-create-catalog-entity-gap.md
> Produced by: `how-to-write-a-orchestrator.template.md`

Deliberately non-conforming orchestrator. It is rejected by `deterministic/check.py`:
the ordered-invocation is left empty and a placeholder remains — the failures the gate rejects.

## Fields

1. **topic-name** — `orchestrate-create-catalog-entity`.
2. **kind** — `orchestrator`.
3. **target-technology** — `nestjs`.
4. **composite-artifact** — a complete principal entity `catalog`.
5. **preconditions** — no use case without a module; no controller without a use case.
6. **ordered-invocation** — _fill here_
7. **governing-rules-per-step** — naming, dual-status, soft-delete, hexagonal.
8. **deterministic-checker** — preconditions + ordered-invocation present; header; no placeholders.
9. **probabilistic-proposer** — derive the invocation, then gate on the checker.
10. **barrel-entry** — `| orchestrate-create-catalog-entity | ... | construction |`

## Deterministic gate
- run `deterministic/check.py <authored-orchestrator>` — expected FAIL (empty ordered-invocation + leftover fill slot).