# Glossary - how-to

> File: 03-definitions/how-to.md
> Tier: tech-neutral. One term, one file.

## Definition

- **how-to** - the L4 citizen with the "construct" office: an atomic, predictable
  procedure that constructs ONE artifact (a single step, a single output), sibling of the
  Rule (invariant) and the Orchestrator (assemble). It carries its form-fields + a
  probabilistic proposer (`probabilistic/propose.md`) + a deterministic checkpoint
  (`deterministic/check.py`), and conforms to L1 rule 9 (probabilistic proposes,
  deterministic guarantees).
- **The frontier of offices (this is the invariant):** a how-to is the UNIT OF
  CONSTRUCTION — the ONLY citizen that actually builds an artifact. A rule never
  constructs; an orchestrator never constructs directly; construction happens in the
  how-to. Whatever the how-to builds, it builds WITHIN the rules that govern it — the
  governing rules are BUNDLED with the step when the how-to is invoked by an orchestrator,
  and the how-to RUNS INSIDE those invariants (it does not re-author them, it does not
  check them as its own gate; its own gate is the artifact it produces).
- Consequence of the frontier: the dependency flow is strictly one-directional and acyclic —
  `orchestrator → invokes → how-to → runs-within → rule`. A how-to is invoked by an
  orchestrator; it never invokes another orchestrator, never re-states a rule, and never
  checks a rule's gate as a substitute for its own checkpoint. Its checkpoint verifies the
  ONE artifact it constructs.
- A how-to can be a pure construction (per-technology, e.g. build a form section) or a
  corpus form-mechanism that author other artifacts (e.g. `how-to-write-a-rule`,
  `how-to-write-a-orchestrator`, `how-to-write-a-specification`). Either way, ONE how-to
  produces ONE artifact, atomically and predictably.
- Companion terms: `rule`, `orchestrator`, `build-pipeline`, `audit-pipeline`. See
  `01-principles/02-methodology.md` §3bis (the three citizens) and `01-principles/03-rules.md` §1.