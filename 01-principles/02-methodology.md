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
| 5 | **Rules** | the bricks that determine how things are done | L1–L5 `04-rules/<level>/<layer>/<tech>/<rule>/` |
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

- **Rules** (step 5) are the **most important construct**: the bricks that determine, probabilistically and deterministically, HOW things are done. Probabilistic proposes (`propose-<rule>.md`); deterministic guarantees at the concern's own gate (rule 9): structure-checkers for architecture, connection-checkers for engineering, and the test suite for behavior. Each rule declares its gate. Rules compose into two pipelines using the same bricks: **build** (assemble) and **audit** (verify).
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

## 4. Documentation Is Living

- A design change is documented before touching DB/code (document-first). — MUST
- Code, docs, comments in English; Spanish only in conversation / `//es:` JSDoc. — MUST
- Duplicated or contradictory docs are invalid; one source of truth per topic. — MUST
- Declared reality must match built reality; a mismatch is a model bug, fixed in the docs — unless genuinely exceptional, then via an override.

## References

- Heart: `00-akuri-oma-system.md` · Metamodel: `01-metamodel.md` · Rules: `03-rules.md`
- Features: `04-features.md` · Overrides: `05-overrides.md`
- Guidelines (form-templates): `../02-how-to/`