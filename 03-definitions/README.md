# Akuri-OMA — The Reduced Lexicon

> File: 03-definitions/README.md
> Tier: tech-neutral. Single source of truth for the language of the system. All definitions in one document (formerly one term per file).

The lexicon is kept minimal: only the terms that carry weight in the core principles and the it-forms (`feature`, `functionality`, `architecture`, `engineering`, `build`/`audit` pipelines, `workflow`, `rule`, `override`, `level-of-authority`, `strict-by-default`, `manifest`, `instance-pool`, `test`, `akuri-oma`). Terms that were pruned (environments, naming-convention, layer, element-id, boilerplate, etc.) were moved to the legacy corpus; their meaning lives in the principles, not in separate files.

Add a term here only when it carries real weight across the corpus; otherwise fold it into a principle or a how-to. One term, one sense, unambiguous (L1 rule 3).

## Quick reference

| Term | Quick meaning |
|------|---------------|
| `akuri-oma` | the methodology: generate software from rules applied hierarchically |
| `feature` | WHAT the system must do (a capability) |
| `functionality` | totally vertical unit: persistence → backend → frontend → back |
| `architecture` | WHERE + HOW (placement + structure); never judges "works" |
| `engineering` | whether it works and how pieces glue |
| `build-pipeline` | ladder of rule-bricks that ASSEMBLE |
| `audit-pipeline` | ladder of deterministic rules that VERIFY |
| `workflow` | the state of data and its transformations (a dimension, not a layer) |
| `rule` | normative statement; MUST wherever it applies |
| `how-to` | the L4 citizen that CONSTRUCTS ONE artifact, atomically; runs within the rules that govern it |
| `orchestrator` | the L4 citizen that ASSEMBLES: verifies preconditions, invokes how-tos in order, bundles governing rules per step; NEVER uses a rule directly |
| `override` | scoped, audited direction of a strict rule |
| `level-of-authority` | the decision scope of a rule (L1..L5) |
| `operational-area` | the physical arena of work (A1 Methodology · A2 Specification · A3 Execution) |
| `strict-by-default` | rules strict unless a valid override |
| `manifest` | the project's purpose + scope (source of truth) |
| `instance-pool` | ONE declared instance of a technology (L4) |
| `engineering-tool` | a capability the system uses to build/verify (MCP server, memory, code-intelligence, CLI, agent); declared per project, distinct from product technologies |
| `test` | deterministic behavior-gate: verifies predictable results for given inputs |

---

## Definitions

### akuri-oma

- **akuri-oma** — the methodology: generate software from rules applied hierarchically by level.

### architecture

- **architecture** — WHERE each thing lives, and HOW it is structured; it never judges "does it work". Its deterministic gate is a structure-checker: predicts where each thing belongs, so location is foretellable without reading everything. See `../01-principles/00-akuri-oma-system.md` rule 9.

### audit-pipeline

- **audit pipeline** — the ordered ladder of deterministic rules that VERIFY a feature (and a prototype) across the whole tree: run each `check-<rule>.py` / `*_auditor.py` over the feature's slices, and report per-functionality compliance. It mirrors the build ladder (the same rule-bricks, now as auditors). When an audited artifact does not comply (in particular an externally-built prototype), the strategy is to build a NEW correct version inspired by the legacy, never to patch it. Its materialization lives per technology (the technology's own audit-pipeline ladder). Companion terms: `build-pipeline`, `fix-pipeline`, `rule`, `feature`.
- **THE REPORT HOME OF RULES**: the audit pipeline is where a rule's own `check-<rule>.py` runs and reports (exit 0/1). Rules are NEVER executed inside an orchestrator or a how-to — the how-to constructs the artifact within the invariant and its own gate verifies the individual artifact; the rule reports in the audit. Orchestrators report steps, the audit reports rules. A step that only verifies without constructing is not a how-to: it is the orchestrator's own gate or an audit-pipeline step. See `01-principles/02-methodology.md` §3bis (mechanism of guarantee) and `01-principles/03-rules.md` §3.
- **audit snapshot** — a point-in-time, immutable record of an audit run. It is created once at the moment of the run and NEVER edited afterwards; each run lands in a NEW timestamped folder (`audit-<ts>/`), and a timestamp collision is ABORT, never an overwrite.
- **remediation report** — the SEPARATE record of what was fixed between two audits (`remediation-<ts>/` or `fix-<ts>/`): what was fixed, builder vs hand-fix, files touched, verification. It may evolve while the remediation is in flight; the audit snapshot it refers to never does.
- **audit cycle** — the inter-run sequence `audit → remediation → re-audit → …` until a re-audit passes: a failing `audit-<ts>/` snapshot is followed by a separate remediation report, then by a FRESH `audit-<ts>/` that re-audits the module AND verifies the previous remediation is still in place. A snapshot never documents completed remediation; completed remediation lives in the new remediation report, never by editing the snapshot.

### build-pipeline

- **build pipeline** — the ordered ladder of rule-bricks (assembly) that turn a feature's WHAT into a conforming artifact: analyze domain, scaffold, generate ports/use-cases/controllers/adapters, connect, test. Each step proposes (probabilistically) and is gated by its deterministic checker. Its materialization lives per technology (the technology's own build-pipeline ladder). It is the construction face of the same bricks that the audit pipeline verifies. Companion terms: `audit-pipeline`, `fix-pipeline`, `rule`.

### engineering

- **engineering** — does-it-work: the concrete logic and wiring that connect placed elements to their declared dependencies. Its deterministic gate is a connection-checker: no dangling reference. Behavior is separate — guaranteed by tests (see `test`). See `../01-principles/00-akuri-oma-system.md` rule 9.

### engineering-tool

- **engineering-tool** — a capability the system itself uses to build or verify, distinct from the product technologies declared in the tech-stack: an MCP server, a memory system, a code-intelligence engine, a CLI, or an agent surface. It is cross-project engineering infrastructure, not a product element.
- Each engineering tool is declared per project under `04-engineering-tools/` (A2) with its interface and config location, and its declaration MUST match the real environment ("declared = built", L1 rule 9): the interface binary exists and the config location actually declares the tool.
- Engineering tools are the arena where engineering happens (memory, code intelligence, agent surfaces); they are NOT the product's persistence/backend/frontend technologies (those belong to the tech-stack, L3).
- See `02-how-to/how-to-write-a-engineering-tool/` (the form-mechanism that produces the declaration) and `01-principles/01-metamodel.md` §5 (the A1..A3 arenas).

### feature

- **feature** — an engineering statement of WHAT the system must do: a capability the user or system acquires; realized by workflows, and decomposed into functionalities.
- In Akuri-OMA a feature is materialized as a **folder** under `05-features/<feature>/` with TWO documents: `README.md` (the requirement: purpose, capabilities, boundaries, functionalities) and `vertical.md` (the construction guide: the persistence → backend → frontend trace per functionality). It is the requirement the per-technology orchestrator executes; it is NOT a build/audit document (those are the orchestrator's gates).

### functionality

- **functionality** — a totally vertical functional unit of a feature: traverses persistence → backend → frontend → back; belongs to exactly one feature; never a standalone layer piece.
- In Akuri-OMA each functionality is one row of the feature's `vertical.md` — with its top-down chain (table → use-case → endpoint → api-sdk → page) and bottom-up trace (every placed element → its functionality).

### how-to

- **how-to** — the L4 citizen with the "construct" office: an atomic, predictable procedure that constructs ONE artifact (a single step, a single output), sibling of the Rule (invariant) and the Orchestrator (assemble). It carries its form-fields + a probabilistic proposer (`probabilistic/propose.md`) + a deterministic checkpoint (`deterministic/check.py`), and conforms to L1 rule 9 (probabilistic proposes, deterministic guarantees).
- **The frontier of offices (this is the invariant):** a how-to is the UNIT OF CONSTRUCTION — the ONLY citizen that actually builds an artifact. A rule never constructs; an orchestrator never constructs directly; construction happens in the how-to. Whatever the how-to builds, it builds WITHIN the rules that govern it — the governing rules are BUNDLED with the step when the how-to is invoked by an orchestrator, and the how-to RUNS INSIDE those invariants (it does not re-author them, it does not check them as its own gate; its own gate is the artifact it produces).
- Consequence of the frontier: the dependency flow is strictly one-directional and acyclic — `orchestrator → invokes → how-to → runs-within → rule`. A how-to is invoked by an orchestrator; it never invokes another orchestrator, never re-states a rule, and never checks a rule's gate as a substitute for its own checkpoint. Its checkpoint verifies the ONE artifact it constructs.
- A how-to can be a pure construction (per-technology, e.g. build a form section) or a corpus form-mechanism that author other artifacts (e.g. `how-to-write-a-rule`, `how-to-write-a-orchestrator`, `how-to-write-a-specification`). Either way, ONE how-to produces ONE artifact, atomically and predictably.
- Companion terms: `rule`, `orchestrator`, `build-pipeline`, `audit-pipeline`. See `01-principles/02-methodology.md` §3bis (the three citizens) and `01-principles/03-rules.md` §1.

### instance-pool

- **instance pool** — the L4 collection of ONE declared instance of a technology: where it lives in the repo, its entry point, its naming in code/scripts/config; two instances of the same technology are independent cores.

### level-of-authority

- **level of authority** — the decision scope of a rule, materialized as a physical place; a rule lives at the exact level it governs.

### manifest

- **manifest (project manifest)** — the starting artifact of a project: its purpose + scope; the source of truth for everything built.

### operational-area

- **operational-area** — the **physical arena** where the system operates — the second axis (A1..A3), orthogonal to the authority levels (L1..L5 decision scope). Exactly three: **A1 Methodology** (governs), **A2 Specification** (declares, per project), **A3 Execution** (builds / is-the-truth, per codebase). Every artifact lives in exactly one arena AND carries exactly one level.
- Coherence: A2 MUST match A3's reality ("declared = built"). Do not confuse with the levels — an arena is a folder boundary; a level is the authority of what lives inside it.
- See `01-principles/01-metamodel.md` §5 · `02-how-to/how-to-write-a-operational-area/`.

### orchestrator

- **orchestrator** — the L4 citizen with the "assemble" office, sibling of the Rule (invariant) and the How-To (atomic construction). It verifies preconditions, then **invokes the how-tos in canonical order** and assembles the composite action, while **bundling the governing rules per step**. It is a ROLE inside L4, not a level (it does not add to L1..L5).
- **The frontier of offices (this is the invariant):** an orchestrator NEVER uses a rule directly. It does not invoke a rule's gate, does not call `check-<rule>.py` as a step of its own, and does not re-state an invariant as if it were the rule's author. The rule GOVERNS; the how-to CONSTRUCTS; the orchestrator INVOKES how-tos and BUNDLES rules with each step. The rule is not "called" — it is BUNDLED: the invoked step RUNS WITHIN the invariants that govern it. The only checker an orchestrator owns is its OWN `deterministic/check.py` (precondition + Socratic sufficiency + artefact conformance of the orchestrator doc itself) — that is the orchestrator's gate, not a rule.
- Consequence of the frontier: the dependency flow is strictly one-directional and acyclic — `orchestrator → invokes → how-to → runs-within → rule`. A rule never invokes an orchestrator; a how-to never invokes an orchestrator; an orchestrator never constructs directly (it delegates construction to the how-tos) and never enforces an invariant directly (it delegates that to the bundled rules through the invoked steps).
- Each orchestrator conforms to L1 rule 9: it proposes (probabilistically, via its `probabilistic/propose.md`) and is gated by its co-located deterministic checker. Every orchestrator is a Socratic agent: it solicits its conditions of entry, accepts ONLY valid options, and ABORTS if any condition is not correctly given (the golden rule).
- **Audit variant (how we use it today):** an orchestrator may be a BUILD orchestrator (invokes the construction how-tos in canonical order) or an AUDIT orchestrator (invokes SINGLE-PURPOSE deterministic audit TOOLS per step and closes with a deterministic gate). The audit variant does not construct code — it audits an existing module artifact-by-artifact. Its steps speak a formal mini-language: `STEP <NN> <VERB> <TARGET>` / `DESCRIPCION` / `FOLDER` / `ARGS` / `LOCATE` / `CONFIRM EXISTENCE` / `CONFIRM NOT EMPTY` / `CONFIRM <condition>` / `SET` / `EXECUTE` / `READ` / `USE TOOL <path> ARGS <…>` / `FOR EACH … DO … END` / `IF OK → CONTINUE` / `IF NOT → <SEVERITY>` / `FEEDBACK` / `REPORT STEP <NN>: PASS` / `END STEP`. The FIRST action of every step is a `CONFIRM EXISTENCE` entry gate (`IF OK → CONTINUE` / `IF NOT → ABORT`); every punctual action calls its SINGLE-PURPOSE tool via `USE TOOL`; severity is `ABORT` (stops the run) · `CRITICAL` (gate FAIL) · `WARNING` (finding) · `INFO` (advisory). Reference artifact: `examples/_conforming/orchestrate-audit-module.md` and the live orchestrator `src/modules/00-audit/audit.module.orchestrator.md` (invesnetwork-backend).
- Companion terms: `how-to`, `rule`, `build-pipeline`, `audit-pipeline`. See `01-principles/02-methodology.md` §3bis (the three citizens) and `01-principles/03-rules.md` §1.

### override

- **override** — a first-class artifact that directs a strict rule: names the base rule, declares its scope, cites its reason, never rescinds the rule globally; the more specific rule prevails within its declared scope.

### rule

- **rule** — a normative statement of what must (or must not) happen; MUST wherever it applies; a rule that is not MUST is not a rule.
- **The frontier of offices**: a rule GOVERNS, it does not construct and does not assemble. It is never used directly by an orchestrator: the orchestrator BUNDLES the rule with the invoked how-to, and the step RUNS WITHIN the invariant. Companion terms: `how-to` and `orchestrator`, and `01-principles/02-methodology.md` §3bis.

### strict-by-default

- **strict-by-default** — every rule defaults to strict; relaxed only by a valid, scoped override.

### test

- **test** — a deterministic behavior-gate: the suite that verifies the system produces predictable results for given inputs. It is the guarantee of BEHAVIOR, distinct from architecture (structure-checkers) and engineering (connection-checkers). See `../01-principles/00-akuri-oma-system.md` rule 9.

### workflow

- **workflow** — the state of data, and every transformation of it, over time; a state/dimension, not a layer.

---

*Definitions unified from `03-definitions/*.md` (one term per file) into this single document. The individual files were removed; this document is the sole source of truth for the lexicon.*