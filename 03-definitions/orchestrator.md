# Glossary - orchestrator

> File: 03-definitions/orchestrator.md
> Tier: tech-neutral. One term, one file.

## Definition

- **orchestrator** - the L4 citizen with the "assemble" office, sibling of the Rule
  (invariant) and the How-To (atomic construction). It verifies preconditions, then
  **invokes the how-tos in canonical order** and assembles the composite action, while
  **bundling the governing rules per step**. It is a ROLE inside L4, not a level (it does
  not add to L1..L5).
- **The frontier of offices (this is the invariant):** an orchestrator NEVER uses a rule
  directly. It does not invoke a rule's gate, does not call `check-<rule>.py` as a step of
  its own, and does not re-state an invariant as if it were the rule's author. The rule
  GOVERNS; the how-to CONSTRUCTS; the orchestrator INVOKES how-tos and BUNDLES rules with
  each step. The rule is not "called" — it is BUNDLED: the invoked step RUNS WITHIN the
  invariants that govern it. The only checker an orchestrator owns is its OWN
  `deterministic/check.py` (precondition + Socratic sufficiency + artefact conformance of
  the orchestrator doc itself) — that is the orchestrator's gate, not a rule.
- Consequence of the frontier: the dependency flow is strictly one-directional and acyclic —
  `orchestrator → invokes → how-to → runs-within → rule`. A rule never invokes an
  orchestrator; a how-to never invokes an orchestrator; an orchestrator never constructs
  directly (it delegates construction to the how-tos) and never enforces an invariant
  directly (it delegates that to the bundled rules through the invoked steps).
- Each orchestrator conforms to L1 rule 9: it proposes (probabilistically, via its
  `probabilistic/propose.md`) and is gated by its co-located deterministic checker.
  Every orchestrator is a Socratic agent: it solicits its conditions of entry, accepts
  ONLY valid options, and ABORTS if any condition is not correctly given (the golden rule).
- **Audit variant (how we use it today):** an orchestrator may be a BUILD orchestrator
  (invokes the construction how-tos in canonical order) or an AUDIT orchestrator
  (invokes SINGLE-PURPOSE deterministic audit TOOLS per step and closes with a deterministic
  gate). The audit variant does not construct code — it audits an existing module
  artifact-by-artifact. Its steps speak a formal mini-language: `STEP <NN> <VERB> <TARGET>` /
  `DESCRIPCION` / `FOLDER` / `ARGS` / `LOCATE` / `CONFIRM EXISTENCE` / `CONFIRM NOT EMPTY` /
  `CONFIRM <condition>` / `SET` / `EXECUTE` / `READ` / `USE TOOL <path> ARGS <…>` /
  `FOR EACH … DO … END` / `IF OK → CONTINUE` / `IF NOT → <SEVERITY>` / `FEEDBACK` /
  `REPORT STEP <NN>: PASS` / `END STEP`. The FIRST action of every step is a `CONFIRM
  EXISTENCE` entry gate (`IF OK → CONTINUE` / `IF NOT → ABORT`); every punctual action calls
  its SINGLE-PURPOSE tool via `USE TOOL`; severity is `ABORT` (stops the run) · `CRITICAL`
  (gate FAIL) · `WARNING` (finding) · `INFO` (advisory). Reference artifact:
  `examples/_conforming/orchestrate-audit-module.md` and the live orchestrator
  `src/modules/00-audit/audit.module.orchestrator.md` (invesnetwork-backend).
- Companion terms: `how-to`, `rule`, `build-pipeline`, `audit-pipeline`. See
  `01-principles/02-methodology.md` §3bis (the three citizens) and `01-principles/03-rules.md` §1.