# Propose — One Module at a Time (L1 transversal)

> File: 04-rules/l1/transversal/one-module-at-a-time/probabilistic/propose-one-module-at-a-time.md
> Produced by: `how-to-write-a-rule.template.md` (probabilistic proposer companion)

## What this rule wants

Module operations (audit, create, fix) run ONE module at a time. You never
start the operations of several modules in parallel to "drain" them faster:
each module's operation completes and reports before the next one begins.

## How to propose (sequence the plan)

1. **Enumerate the modules** the plan touches. This is a PLANNING step only —
   listing modules never starts their operations.
2. **Order them as a sequence** and justify the order (dependency, priority,
   risk). Write the order into the plan.
3. **Execute one operation per module**: audit, create, or fix the module,
   run its gate, wait for its REPORT PASS/FAIL, then start the next module.
   Never fork one operation per module to run them concurrently.
4. **Record evidence** for the deterministic gate: one line per module
   operation with its start and end (or a JSON array), so
   `check-one-module-at-a-time.py` can verify no two different modules overlap.

## Heuristics to decide the sequence (proposal-only)

| Evidence | Proposal |
|----------|----------|
| module B imports/uses module A | audit/fix B AFTER A |
| module has pending CRITICAL findings | run it EARLY (unblocks the rest) |
| module is a dependency hub (high fan-in) | run it EARLY, alone |
| module is new, never audited | create/audit it before touching consumers |

These NEVER authorize interleaving: the sequence is a proposal; the gate
decides from the recorded intervals. Overlapping intervals across different
modules => gate FAILs (the run is reported as interleaved, never silently
accepted).

## The normative lines (copy into the rule artifact)

- A second module's operation MUST NOT start while a first is in flight. — MUST NOT
- A module MUST NOT be declared done until its own operation has fully
  completed and reported. — MUST NOT
- The operator MUST execute one operation per module, waiting for completion. — MUST
- An orchestrator MAY schedule several modules, but MUST invoke them serially. — MAY