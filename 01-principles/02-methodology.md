# Methodology — The Authoring Pipeline

> File: 01-principles/02-methodology.md
> Position: the third document. How a project is born and how a task is executed. Refines the heart and metamodel.

## 1. The Authoring Pipeline (a project is born top-down)

Follow this order. Each step produces a fixed artifact at its level. Nothing is built that does not serve the project's purpose within scope (the golden rule).

| # | Step | Artifact | Level |
|---|------|----------|-------|
| 1 | **Manifest** | the project's purpose + scope; the source of truth | L2 `00-project-manifest.md` |
| 2 | **Tech-stack** | declared elements (element-ids) + versions, per layer | L3 `01-tech-stack/<layer>/<tech>/<tech>-<major>.md` |
| 3 | **Instances** | the concrete deployment of each technology in the repo | L4 `02-instance-pool/<layer>/<tech>.md` |
| 4 | **Deployment** | per-environment docs | L2 `03-deployment/<env>/<env>.md` |
| 5 | **Rules** | the bricks that determine how things are done | L1–L5 `04-rules/<rule>.md` |
| 6 | **Features** | the mechanism that describes WHAT is built (requirement + vertical trace) | L2 `05-features/<feature>/{README.md,vertical.md}` |

A project that already exists is **reverse-engineered**: build these docs bottom-up from the real code, so declarations match reality. The real application is the source of truth; a stale declaration is corrected to match it.

## 2. The Process (a task is executed)

1. **Instruct** — the user gives an instruction.
2. **Select** — gather the L1..L5 docs that govern the topic (rule 10).
3. **Prune** — everything out of scope is not read.
4. **Plan** — build the plan strictly from the selected hierarchy. For a construction task at
   instance level, the plan is the **orchestrator** of the composite action (see §3bis).
5. **Execute** — probabilistic results are submitted to the deterministic tool before acceptance (rule 9).
6. **Audit** — deterministic validation checks the result; a failure is a model bug or a code bug, fixed accordingly.

## 3. The Rules vs The Features (the two halves of the system)

- **Rules** (step 5) are the **most important construct**: the bricks that determine, probabilistically and deterministically, HOW things are done. A1 holds the rule as a conceptual document (`04-rules/<rule>.md`); its mechanical guarantee is implemented in A2, per project: probabilistic proposes (`propose-<rule>.md`); deterministic guarantees at the concern's own gate (rule 9): structure-checkers for architecture, connection-checkers for engineering, and the test suite for behavior. Each rule declares its gate. Rules compose into two pipelines using the same bricks: **build** (assemble) and **audit** (verify).
- **Features** (step 6) are the mechanism that describes WHAT is built. Every feature is a
  **folder** with TWO documents (`README.md` = requirement, `vertical.md` = the persistence →
  backend → frontend trace), all using the SAME set of functionalities (see `04-features.md`).
  The build/audit ladders are NOT feature documents — they are the per-technology orchestrators
  and their deterministic checkers.

## 3bis. At the instance level, three citizens — Rule, How-To, Orchestrator

At L4 (per-technology) the build is governed by THREE citizen kinds with **distinct offices**,
not by rules alone (a prior model wrongly converted everything into rules):

| Citizen | Office | Carries |
|---------|--------|---------|
| **Rule** | an invariant that governs | its gate (structure/connection/test); `propose-<rule>.md` + `check-<rule>.py` |
| **How-To** | an atomic, predictable construction of ONE artifact | its form-fields + proposer + deterministic checkpoint (+ tests where they apply) |
| **Orchestrator** | verifies preconditions, then invokes how-tos in order and assembles the composite action; bundles the governing rules per step | precondition checklist + ordered invocation + bundled rule(s) |

The orchestrator is a ROLE inside L4, not a level (it does not add to L1..L5). It is what makes
a "principal entity" built completely and uniformly (entity → standard CRUD → standard workflow →
ports → adapters → use-cases → controllers → tests → swagger → documentation) WITHOUT building
everything-at-once waste: progressive by entity, each step a verifiable, rule-bundled how-to.

### The frontier of offices (the invariant between the three citizens)

The three citizens have DISTINCT offices, and no citizen may perform another's office:

- A **rule** GOVERNS (constrains). It never constructs and never assembles.
- A **how-to** CONSTRUCTS: the ONLY citizen that builds an artifact, atomically.
- An **orchestrator** ASSEMBLES: verifies preconditions, invokes how-tos in order, bundles
  the governing rules per step. It never constructs directly and never enforces a rule
  directly.

**A rule is never used directly by an orchestrator.** The dependency flow is strictly
one-directional and acyclic:

```
orchestrator ──invokes──► how-to ──runs-within──► rule
```

- An orchestrator does NOT call a rule's gate (`check-<rule>.py`) as a step of its own, and
  does not re-state an invariant as if it were the rule's author. It BUNDLES the rule with
  the invoked step: the step RUNS WITHIN the invariants that govern it.
- The only checker an orchestrator owns is its OWN `deterministic/check.py` — the
  orchestrator's gate (precondition + Socratic sufficiency + conformance of its own doc),
  which is NOT a rule.
- A rule never invokes a how-to or an orchestrator; a how-to never invokes an orchestrator
  and never re-authors or checks a rule as a substitute for its own checkpoint.

### The mechanism of guarantee (how rules get applied and reported)

A how-to does NOT "validate rules". It constructs ONE artifact WITHIN the rules that govern
it. The rules are cited by the how-to as the normative context it builds inside; they are
never executed by the how-to. This gives TWO distinct moments of guarantee, in two distinct
places:

| Moment | Who | What it guarantees | Reports |
|--------|-----|--------------------|---------|
| **1. During the build** | the how-to's own gate (`deterministic/check.py` / `build.py`) | the INDIVIDUAL artifact was constructed correctly (it embeds partial conformity with a,b,c) | the artifact: builder exit 0 + its own verifications |
| **2. At the end (audit pipeline)** | each `check-<rule>.py` runs AS AN AUDITOR over the whole built tree | a,b,c / e,f,g held across the assembled result, reported individually | exit 0/1 PER RULE |

The orchestrator reports STEPS (`invoked how-to-1 (PASS) → how-to-2 (PASS) → …`); the rules
do NOT report inside the orchestrator — they report in the audit pipeline. The orchestrator
does not act as a rule-auditor: it ASSEMBLES, the rules AUDIT what was assembled.

- A step that only verifies without constructing is NOT a how-to: it is the orchestrator's
  OWN `deterministic/check.py` (its precondition/result gate) or an audit-pipeline step.
  Auditing IS verifying rules; a verification with no rule has no criterion, hence no sense.
- Every artifact falls under at least the stack's basal rules (`canonical-files`,
  `source-layout`, naming); "a how-to with no rules at all" does not exist — only how-tos
  with no ADDITIONAL specific rules beyond the basal ones.
- Control: every step is gated → a failing step STOPS the pipeline (never skipped to reach
  the last one). Coverage: the orchestrator's "bundled rules" column is the DECLARATION; the
  audit pipeline is the MECHANICAL GUARANTEE. The final compliance gate
  (`check-compliance.py` against the spec's machine-checkable contract) proves the composite
  artifact matches A2; a mismatch fixes A2 or the builder A3, never the artifact.

## 4. Documentation Is Living

- A design change is documented before touching DB/code (document-first). — MUST
- Everything in English: code, comments, and docs; bilingual text only as `en: | es:`
  where explicitly needed. See the rule [`../04-rules/language.md`](../04-rules/language.md). — MUST
- Duplicated or contradictory docs are invalid; one source of truth per topic. — MUST
- Declared reality must match built reality; a mismatch is a model bug, fixed in the docs — unless genuinely exceptional, then via an override.

## References

- Heart: `00-akuri-oma-system.md` · Metamodel: `01-metamodel.md` · Rules: `03-rules.md`
- Features: `04-features.md` · Overrides: `05-overrides.md`
- Guidelines (form-templates): `../02-how-to/`