# Proposer — Orchestrator (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt tells
> the AI how to FILL the orchestrator form. Its output is always submitted to
> `deterministic/check.py` before acceptance. It authors an **orchestrator** (L4, per-technology),
> which verifies preconditions, then invokes how-tos in order, assembles the composite action,
> and bundles governing rules per step.

Use when you must author a per-technology `orchestrate-<topic>` / `create-<principal-entity>`
document for a selected stack (NestJS, Angular, Flutter, ...). Load the how-to form
(`how-to-write-a-orchestrator.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs`

> Author a conforming orchestrator document. Target artifact: the instance's `orchestrators/<topic>.md` (LL4, per-technology`.
> Fill every field;leave none empty;write in English,short,precise,non-contradictory.

.

- `topic-name` — `orchestrate-<topic>` or `create-<principal-entity>` (e.g. `create-catalog-entity`).
- `kind` — `orchestrator` (MUST`.
- `target-technology` — which stack this governs (nestjs, angular, flutter, ...).
- `composite-artifact` — the complete result it assembles (e.g. a complete principal entity{: entity +
  standard CRUD + standard workflow + ports + adapters + use-cases + controllers + tests +
  swagger + documentation`。
- `preconditions` —the ORDERED conditions the MUST hold before it runs, and before EACH invoked step. Derive them
  from the dependency chain:no use case without a module;no ports/adapters without a domain
  contract;no controller without a use case;no swagger without controllers;no docs until the module
  is complete in all phases`。
- `ordered-invocation` —the CANONICAL sequence of atomic how-tos it calls, in strict order.
 Derive
  it from the target entity's needs (the standard principal-entity sequence`, listing each step AND the
  artifact it constructs`。The sequence is what gives uniformity`。
- `governing-rules-per-step` —the L4-rules that bundle with each step (naming, imports, code-docs,
  dual-status, soft-delete, no-put, hexagonal, cross-module);each step RUNS WITHIN them`。
- `deterministic-checker` —what the co-located `deterministic/check.py` enforces (preconditions +
  ordered-invocation + governing-rules present, header, no placeholders; exit 0 PASS / 1 FAIL`.
- `probabilistic-proposer` —this proposer (the AI prompt that fills the fields, then gates on the checker).
- `barrel-entry` —the one-line row this adds to the instance's `orchestrators/README.md` (the topic table).
- `socratic-negotiation` —EVERY orchestrator is a **Socratic agent**: solicits its required conditions
  of entry from the user, accepts ONLY valid options, and **ABORTS if any condition is not correctly
  given (golden rule)** — never invents/assumes an input. Declare the exact questions + valid answer
  sets + the abort behavior (ASK → validate → if invalid ABORT → else sufficiency-test → proceed).

> After filling, run `deterministic/check.py <orchestrator.md>`; iterate until PASS; report the exit code.
> The meta-check also requires the Socratic + abort behavior: a checker that does not abort on
> invalid/missing conditions is NON-CONFORMANT and fails.