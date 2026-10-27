---
file: README.md
doc-type: DEFINITIONS
level: L1
area: A1
position: 7
title: AKURI_OMA_LEXICON
summary: The reduced lexicon — single source of truth for the language of the
  system. One term, one sense, unambiguous; quick reference plus full definitions,
  in alphabetical order.
---

# Akuri-OMA — The Reduced Lexicon

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this is the single source of truth for the language of the system, tier
tech-neutral. All definitions live in one document. One term, one sense, unambiguous
(L1 rule 3).

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to resolve a term; applied in USE_MODE=AUDIT to
detect a term used with a sense other than its definition.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL (L1). No technology is owned at this level.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=REDUCED_LEXICON (only the terms that carry weight).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_TERM_ONE_SENSE; DESIGN_PATTERN=DEF_AS_SOURCE_OF_TRUTH.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-QUICK-REFERENCE

WRITE INFO: the lexicon is kept minimal: only the terms that carry weight in the core
principles and the it-forms (`acceptance criteria`, `akuri`, `akuri-oma`,
`architecture`, `audit-pipeline`, `backlog`, `build-pipeline`, `colocated-corpus`,
`component`, `directive`, `engineering`, `engineering-tool`, `feature`,
`fix-pipeline`, `functionality`, `gate`, `how-to`, `instance-pool`,
`level-of-authority`, `local-first`, `manifest`, `operational-area`, `orchestrator`,
`local deviation`, `pack`, `rule`, `ruleset`, `story`, `strict-by-default`, `test`,
`walking skeleton`, `workflow`). Terms that
were pruned (environments, naming-convention, layer, element-id, boilerplate, etc.)
were moved to the legacy corpus; their meaning lives in the principles, not in
separate files.

WRITE RULE: add a term here only when it carries real weight across the corpus;
otherwise fold it into a principle or a how-to. One term, one sense, unambiguous. — MUST

WRITE INFO: quick reference (alphabetical):
  | Term | Quick meaning |
  |------|---------------|
  | `acceptance criteria` | the 2–3 Given/When/Then conditions, as data, that make one story done and map to tests or manual verification |
  | `akuri` | the colocated folder (`<repo>/.akuri/`) hosting a project's documentation AND the data of the Akuri-OMA tools; discovered LOCAL-FIRST |
  | `akuri-oma` | the system: generate software from rules applied hierarchically |
  | `architecture` | WHERE + HOW (placement + structure); never judges "works" |
  | `audit-pipeline` | ladder of deterministic rules that VERIFY |
  | `backlog` | the persistent, ordered list of one-line vertical stories; never the in-flight sheet |
  | `build-pipeline` | ladder of rule-bricks that ASSEMBLE |
  | `colocated-corpus` | the principle that a project's docs/declarations live inside the project (`.akuri/`), versioned with its code, not in an external folder |
  | `component` | a self-describing unit the engine interacts with (directives, registry, engine, knowledge pack, project) exposing a manifest (`schemaVersion · kind · version · capabilities`); discovered by ONE engine |
  | `directive` | a conceptual normative statement (A1); no gate; enforced by rules in A2 |
  | `engineering` | whether it works and how pieces glue |
  | `engineering-tool` | a capability the system uses to build/verify (MCP server, memory, code-intelligence, CLI, agent); declared per project, distinct from product technologies |
  | `feature` | WHAT the system must do (a capability) |
  | `fix-pipeline` | ladder that remediates a failing audit step (build-then-reverify) |
  | `functionality` | totally vertical unit: persistence → backend → frontend → back |
  | `gate` | the deterministic verifier of a rule (create/audit/fix); a directive has none |
  | `how-to` | the L4 citizen that CONSTRUCTS ONE artifact, atomically; runs within the directives and rules that govern it |
  | `instance-pool` | ONE declared instance of a technology (L4) |
  | `level-of-authority` | the decision scope of a rule (L1..L5) |
  | `local-first` | the resolution order every external artifact uses: the project's `.akuri/<section>` before A2 |
  | `manifest` | the project's purpose + scope (source of truth) |
  | `operational-area` | the physical arena of work (A1 Directives · A2 Registry/Index · A3 Execution) |
  | `directives` | A1: the governance area (principles, directives and support corpus). It governs; it never declares a project and never builds. |
  | `methodology` | An A2 specification of HOW to do something in a domain (a pack of kind methodology). It never names A1; if a text says "the methodology" about A1, it is wrong. |
  | `orchestrator` | the L4 citizen that ASSEMBLES: verifies preconditions, invokes how-tos in order, bundles governing directives/rules per step; NEVER uses a rule directly |
  | `local deviation` | a punctual, project-scoped record in `.akuri/` that relaxes a rule of L3–L5 only; never contradicts L1 or L2; never lives in A1 or A2. It covers **non-conformity imposed by an external contract** (e.g. a client system exports a file named in snake_case while the project rule is kebab-case), so it MUST name what imposes it (`imposed_by`); if it cannot, the rule is failing and must be fixed or amended, never deviated. The audit reports it as declared, never silently. |
  | `blueprint` | the only thing planned ahead: manifest (intent), technology packs, general guidelines and each feature's boundaries. Everything below it is built story by story; specifying it in advance is what produces over-engineering. |
  | `foundation` | the empty skeleton of each declared technology plus an empty database — the physical start of A3. It carries no feature code; everything added after it is justified by a story. |
  | `pack` | a self-contained knowledge artifact (`oma/packs/<slug>/`) standardizing ONE domain — a technology, documentation, design or methodology (rules, rulesets, constructors, patterns, gates) — with its `pack.yaml`; DATA for the engine, never a decision-maker |
  | `rule` | atomic invariant with a deterministic gate (create/audit/fix); MUST wherever it applies |
  | `ruleset` | a named selection of rules: the gates for validity; not a procedure |
  | `story` | a one-line increment of value with a real actor, refined just in time; never a technical task |
  | `strict-by-default` | rules strict unless a valid local deviation (L3–L5 only) |
  | `test` | deterministic behavior-gate: verifies predictable results for given inputs |
  | `walking skeleton` | the first greenfield story: the smallest slice usable end to end |
  | `workflow` | the state of data and its transformations (a dimension, not a layer) |

### SECTION 02-DEFINITIONS

WRITE DEF: acceptance criteria — the 2–3 conditions, written as Given/When/Then and
carried as data (not prose), that make one story done. They describe what the user
sees or gets, never how it is implemented; more than three means the story is split.
Each criterion is covered by a test or declared as manual verification before the code
is written. Companion terms: `story`, `test`.

WRITE DEF: akuri — the colocated folder inside an A3 repo (`<repo>/.akuri/`) that
hosts a project's documentation AND the data of the Akuri-OMA tools (manifest,
tech-stack, instance-pool, rules, rulesets, tools, functional docs). A2 declares only
the pointer (`repo-location` + `akuri-root`); every external artifact discovers the
folder LOCAL-FIRST and adapts to it. See `../01-principles/01-metamodel.md` SECTION 06.

WRITE DEF: akuri-oma — the system: generate software from rules applied
hierarchically by level.

WRITE DEF: architecture — WHERE each thing lives, and HOW it is structured; it never
judges "does it work". Its deterministic gate is a structure-checker: predicts where
each thing belongs, so location is foretellable without reading everything. See
`../01-principles/00-akuri-oma-system.md` rule 9.

WRITE DEF: audit-pipeline — the ordered ladder of deterministic rules that VERIFY a
feature (and a prototype) across the whole tree: run each `check-<rule>.py` (the gate
of the RULE that enforces a DIRECTIVE) over the feature's slices, and report
per-functionality compliance. It mirrors the build ladder (the same rule-bricks, now
as auditors). When an audited artifact does not comply (in particular an
externally-built prototype), the strategy is to build a NEW correct version inspired
by the legacy, never to patch it. Its materialization lives per technology. Companion
terms: `build-pipeline`, `fix-pipeline`, `directive`, `rule`, `feature`.
  - THE REPORT HOME OF RULES — the audit pipeline is where a rule's own
    `check-<rule>.py` runs and reports (exit 0/1). Rules are NEVER executed inside an
    orchestrator or a how-to — the how-to constructs the artifact within the invariant
    and its own gate verifies the individual artifact; the rule reports in the audit.
    Orchestrators report steps, the audit reports rules. A step that only verifies
    without constructing is not a how-to: it is the orchestrator's own gate or an
    audit-pipeline step. See `01-principles/02-process.md` SECTION 04 and
    `01-principles/03-rules.md` SECTION 03.
  - audit snapshot — a point-in-time, immutable record of an audit run. It is created
    once at the moment of the run and NEVER edited afterwards; each run lands in a NEW
    timestamped folder (`audit-<ts>/`), and a timestamp collision is ABORT, never an
    overwrite.
  - remediation report — the SEPARATE record of what was fixed between two audits
    (`remediation-<ts>/` or `fix-<ts>/`): what was fixed, builder vs hand-fix, files
    touched, verification. It may evolve while the remediation is in flight; the audit
    snapshot it refers to never does.
  - audit cycle — the inter-run sequence `audit → remediation → re-audit → …` until a
    re-audit passes. A snapshot never documents completed remediation; completed
    remediation lives in the new remediation report, never by editing the snapshot.

WRITE DEF: backlog — the persistent, ordered list of one-line vertical stories for a
capability, with the state of each (done / partial / pending) and its evidence. It is
a list, not a plan: a story carries no criteria until it is refined just in time, and
it is never the in-flight sheet. The order is the data; there are no numeric
priorities. The in-flight sheet and its gates belong to the work-layer methodology in
A2. Companion terms: `story`, `acceptance criteria`, `feature`.

WRITE DEF: build-pipeline — the ordered ladder of rule-bricks (assembly) that turn a
feature's WHAT into a conforming artifact: analyze domain, scaffold, generate
ports/use-cases/controllers/adapters, connect, test. Each step proposes
(probabilistically) and is gated by its deterministic checker. Its materialization
lives per technology. It is the construction face of the same bricks that the audit
pipeline verifies. Companion terms: `audit-pipeline`, `fix-pipeline`, `rule`.

WRITE DEF: colocated-corpus — the principle that a project's documentation and the
data of the Akuri-OMA tools live inside the project (under `.akuri/`), versioned
with its code and its branches, rather than in an external folder. A2 stays as the
declarative registry: it resolves the project's location and its `.akuri/` root.

WRITE DEF: component — a self-describing unit the engine interacts with, exposing a
manifest (`manifest.yaml` or `pack.yaml`) with `schemaVersion`, `kind`, `version` and
`capabilities`. Kinds: `directives` (A1), `registry` (A2), `engine` (adl, pseudocode,
the engine itself), knowledge `pack` (technology/documentation/design/methodologies),
and `project` (A3 `.akuri/`). ONE engine discovers and composes every component;
adding one is adding a self-describing folder, with zero engine code. Nature is NOT
flattened: only knowledge packs are DATA; directives govern, engines execute. See
`../01-principles/01-metamodel.md` SECTION 07. Companion terms: `pack`,
`operational-area`, `engineering-tool`.

WRITE DEF: directive — a conceptual normative statement at exactly one level: it
states what must (or must not) happen and obliges, but it is conceptual and carries
NO deterministic gate. It lives in A1 (`04-directives/<directive>.md`). Its
enforcement — the RULE with its gate — lives in the pack that applies it; a directive
may be enforced by one or more rules.

WRITE DEF: engineering — does-it-work: the concrete logic and wiring that connect
placed elements to their declared dependencies. Its deterministic gate is a
connection-checker: no dangling reference. Behavior is separate — guaranteed by tests
(see `test`). See `../01-principles/00-akuri-oma-system.md` rule 9.

WRITE DEF: engineering-tool — a capability the system itself uses to build or verify,
distinct from the product technologies declared in the tech-stack: an MCP server, a
memory system, a code-intelligence engine, a CLI, or an agent surface. It is
cross-project engineering infrastructure, not a product element.
  - Each engineering tool is declared per project under `04-engineering-tools/` (A2)
    with its interface and config location, and its declaration MUST match the real
    environment ("declared = built", L1 rule 9): the interface binary exists and the
    config location actually declares the tool.
  - Engineering tools are the arena where engineering happens (memory, code
    intelligence, agent surfaces); they are NOT the product's
    persistence/backend/frontend technologies (those belong to the tech-stack, L3).
  - See `02-how-to/how-to-write-a-document/` (generic form-mechanism; doc-type not yet
    registered) and `01-principles/01-metamodel.md` SECTION 05.

WRITE DEF: family (pack) — the substrate a set of packs standardizes (`nest`, `angular`,
`git`). It groups mutually exclusive **variants** of the same technology. A project
declares exactly one selectable pack per family it uses; the family itself has no
version. Aliases (`nestjs`) name the family, never a variant.

WRITE DEF: feature — an engineering statement of WHAT the system must do: a capability
the user or system acquires; realized by workflows, and decomposed into
functionalities.
  - In Akuri-OMA a feature is materialized as a folder under `05-features/<feature>/`
    with TWO documents: `README.md` (the requirement: purpose, capabilities,
    boundaries, functionalities) and `vertical.md` (the construction guide: the
    persistence → backend → frontend trace per functionality). It is the requirement
    the per-technology orchestrator executes; it is NOT a build/audit document (those
    are the orchestrator's gates).

WRITE DEF: fix-pipeline — the ordered ladder that REMEDIATES a failing audit step:
build-then-reverify over the same bricks (the build pipeline applied to a violation,
followed by a re-audit). A fix is a build applied to something that failed its audit;
it never rewrites an audit snapshot. Companion terms: `build-pipeline`,
`audit-pipeline`, `remediation report`.

WRITE DEF: functionality — a totally vertical functional unit of a feature: traverses
persistence → backend → frontend → back; belongs to exactly one feature; never a
standalone layer piece.
  - In Akuri-OMA each functionality is one row of the feature's `vertical.md` — with
    its top-down chain (table → use-case → endpoint → api-sdk → page) and bottom-up
    trace (every placed element → its functionality).

WRITE DEF: gate — the deterministic verifier of a rule: the tool that does ONE thing
in three flavors (`--action=create|audit|fix`) and either passes or fails the same way
every time. A RULE is the pair (invariant + gate): a rule that has no gate is not a
rule. A DIRECTIVE has NO gate; it is enforced by the rules (gates) that implement it.
  - The gate lives by proximity, next to the artifact it verifies (A2, per project and
    per technology). Its rule is applied by reference: `INVOKE --rule=<RULE_ID>
    --action=<create|audit|fix>`.

WRITE DEF: how-to — the L4 citizen with the "construct" office: an atomic, predictable
procedure that constructs ONE artifact (a single step, a single output), sibling of
the Rule (invariant) and the Orchestrator (assemble). It carries its form-fields + a
probabilistic proposer (`probabilistic/propose.md`) + a deterministic checkpoint
(`deterministic/check.py`), and conforms to L1 rule 9.
  - The frontier of offices (this is the invariant): a how-to is the UNIT OF
    CONSTRUCTION — the ONLY citizen that actually builds an artifact. A rule never
    constructs; an orchestrator never constructs directly; construction happens in the
    how-to. Whatever the how-to builds, it builds WITHIN the DIRECTIVES that govern it
    and the RULES that enforce them — the governing directives/rules are BUNDLED with
    the step when the how-to is invoked by an orchestrator, and the how-to RUNS INSIDE
    those invariants (it does not re-author them, it does not check them as its own
    gate; its own gate is the artifact it produces).
  - Consequence of the frontier: the dependency flow is strictly one-directional and
    acyclic — `orchestrator → invokes → how-to → runs-within → directive/rule`. A
    how-to is invoked by an orchestrator; it never invokes another orchestrator, never
    re-states a rule, and never checks a rule's gate as a substitute for its own
    checkpoint. Its checkpoint verifies the ONE artifact it constructs.
  - A how-to can be a pure construction (per-technology, e.g. build a form section) or
    a corpus form-mechanism that authors artifacts. The corpus has ONE generic
    form-mechanism, `how-to-write-a-document`, which consumes the DOC-TYPE CONTRACT
    REGISTRY (`02-how-to/how-to-write-a-document/doc-types.json`): a new artifact kind
    is a new registry entry (fields + checker), never a new how-to. Either way, ONE
    how-to produces ONE artifact, atomically and predictably.
  - Companion terms: `rule`, `ruleset`, `orchestrator`, `build-pipeline`,
    `audit-pipeline`. See `01-principles/02-process.md` SECTION 04 and
    `01-principles/03-rules.md` SECTION 01.

WRITE DEF: instance-pool — the L4 collection of ONE declared instance of a technology:
where it lives in the repo, its entry point, its naming in code/scripts/config; two
instances of the same technology are independent cores.

WRITE DEF: level-of-authority — the decision scope of a rule, materialized as a
physical place; a rule lives at the exact level it governs.

WRITE DEF: local-first — the resolution order every external artifact follows: read
the project's `<repo>/<akuri-root>/<section>`. A2 keeps only the registry entry
(`repo-location` + `akuri-root`); there is no A2 content to fall back to.

WRITE DEF: manifest — the starting artifact of a project: its purpose + scope; the
source of truth for everything built.

WRITE DEF: operational-area — the physical arena where the system operates — the
second axis (A1..A3), orthogonal to the authority levels (L1..L5 decision scope).
Exactly three: A1 Directives (governs), A2 Registry/Index (declares WHERE everything
lives — projects, packs, technologies — cross-project scope), A3 Execution (builds /
is-the-truth, per codebase, with its `.akuri/` as per-project scope). Every artifact
lives in exactly one arena AND carries exactly one level.
  - Coherence: A2 MUST match A3's reality ("declared = built"). Do not confuse with
    the levels — an arena is a folder boundary; a level is the authority of what lives
    inside it.
  - See `01-principles/01-metamodel.md` SECTION 05.

WRITE DEF: orchestrator — the L4 citizen with the "assemble" office, sibling of the
Rule (invariant) and the How-To (atomic construction). It verifies preconditions,
then invokes the how-tos in canonical order and assembles the composite action, while
bundling the governing DIRECTIVES (and the RULES that enforce them) per step. It is a
ROLE inside L4, not a level.
  - The frontier of offices (this is the invariant): an orchestrator NEVER uses a rule
    directly. It does not invoke a rule's gate, does not call `check-<rule>.py` as a
    step of its own, and does not re-state an invariant as if it were the rule's
    author. The rule GOVERNS; the how-to CONSTRUCTS; the orchestrator INVOKES how-tos
    and BUNDLES directives/rules with each step. The rule is not called — it is
    BUNDLED: the invoked step RUNS WITHIN the invariants that govern it. The only
    checker an orchestrator owns is its OWN `deterministic/check.py` (precondition +
    Socratic sufficiency + artefact conformance of the orchestrator doc itself).
  - Consequence of the frontier: the dependency flow is strictly one-directional and
    acyclic — `orchestrator → invokes → how-to → runs-within → directive/rule`. A rule
    never invokes an orchestrator; a how-to never invokes an orchestrator; an
    orchestrator never constructs directly and never enforces an invariant directly.
  - Each orchestrator conforms to L1 rule 9: it proposes (probabilistically, via its
    `probabilistic/propose.md`) and is gated by its co-located deterministic checker.
    Every orchestrator is a Socratic agent: it solicits its conditions of entry,
    accepts ONLY valid options, and ABORTS if any condition is not correctly given
    (the golden rule).
  - Audit variant: an orchestrator may be a BUILD orchestrator (invokes the
    construction how-tos in canonical order) or an AUDIT orchestrator (invokes
    SINGLE-PURPOSE deterministic audit TOOLS per step and closes with a deterministic
    gate). The audit variant does not construct code — it audits an existing module
    artifact-by-artifact. Its steps speak a formal mini-language: `STEP <NN> <VERB>
    <TARGET>` / `DESCRIPCION` / `FOLDER` / `ARGS` / `LOCATE` / `CONFIRM EXISTENCE` /
    `CONFIRM NOT EMPTY` / `CONFIRM <condition>` / `SET` / `EXECUTE` / `READ` / `USE
    TOOL <path> ARGS <…>` / `FOR EACH … DO … END` / `IF OK → CONTINUE` / `IF NOT →
    <SEVERITY>` / `FEEDBACK` / `REPORT STEP <NN>: PASS` / `END STEP`. The FIRST action
    of every step is a `CONFIRM EXISTENCE` entry gate (`IF OK → CONTINUE` / `IF NOT →
    ABORT`); every punctual action calls its SINGLE-PURPOSE tool via `USE TOOL`;
    severity is `ABORT` (stops the run) · `CRITICAL` (gate FAIL) · `WARNING` (finding)
    · `INFO` (advisory). Reference artifact: `examples/_conforming/orchestrate-audit-module.md`
    and the live orchestrator `src/modules/00-audit/audit.module.orchestrator.md`
    (invesnetwork-backend).
  - Companion terms: `how-to`, `rule`, `build-pipeline`, `audit-pipeline`. See
    `01-principles/02-process.md` SECTION 04 and `01-principles/03-rules.md`
    SECTION 01.

WRITE DEF: local deviation — a punctual, project-scoped record in the project's
`.akuri/` that relaxes a rule of L3–L5 only: names the base rule, declares its scope,
cites its reason, never contradicts L1 or L2, and never lives in A1 or A2.

WRITE DEF: pack — a frozen, verifiable decision about HOW a domain is done: one
**variant** of a substrate (a technology, a practice or a medium) expressed as rules
with gates, rulesets, constructors and patterns, self-described by `pack.yaml`. It
exists for **consistency**: the same rules always, never a different style. It does
not teach the substrate (the model or a skill knows it); it fixes the variant and
detects drift. The library is frozen and versioned; a project declares the packs it
uses in `.akuri/01-tech-stack/stack.yaml` and the engine resolves technology/alias →
**family** → the declared variant. There is no default: an undeclared family stops the
engine. The library is open to new variants; the cycle is detect → declare → use, and
build the variant when it does not exist. Packs live at `oma/packs/<group>/<slug>/`; `packs.yaml` is generated.
Companion terms: `family`, `variant`, `rule`, `ruleset`, `how-to`.

WRITE DEF: rule — an atomic, deterministic invariant: the enforcement of a directive
(or of a technology requirement), with its gate (create/audit/fix) and MUST wherever
it applies. A rule that is not MUST, or that has no gate, is not a rule. It lives in
its pack, next to its gate (never in A2).
  - The frontier of offices: a rule GOVERNS, it does not construct and does not
    assemble. It is never used directly by an orchestrator: the orchestrator BUNDLES
    the rule with the invoked how-to, and the step RUNS WITHIN the invariant.
    Companion terms: `directive`, `gate`, `ruleset`, `how-to`, `orchestrator`, and
    `01-principles/02-process.md` SECTION 04.

WRITE DEF: ruleset — a NAMED selection of rules: the body of gates that an artifact
of a given kind must satisfy to be valid. It is NOT a procedure: it only declares
which rules (gates) apply in a context (a technology, an artifact kind, an instance).
It is composed by reference (RULE_IDs), never by repeating rule text; and it never
mixes technologies: an Angular ruleset and a React ruleset are separate and disjoint.
  - Applying a ruleset is the job of a procedure: iterate its rules and invoke each
    gate, `INVOKE --rule=<RULE_ID> --action=<create|audit|fix>`.

WRITE DEF: story (user story) — a one-line increment of value: "as a real actor, I
want an action, so that a benefit". It delivers value on its own, cuts through every
layer, and is refined just in time into acceptance criteria and a plan. Its actor is
never the developer, the system or the database: infrastructure is built inside the
first story that needs it. Work without user value is a `task`, not a story. Companion
terms: `backlog`, `acceptance criteria`, `walking skeleton`, `feature`.

WRITE DEF: strict-by-default — every rule defaults to strict; relaxed only by a valid
local deviation scoped to L3–L5.

WRITE DEF: test — a deterministic behavior-gate: the suite that verifies the system
produces predictable results for given inputs. It is the guarantee of BEHAVIOR,
distinct from architecture (structure-checkers) and engineering
(connection-checkers). See `../01-principles/00-akuri-oma-system.md` rule 9.

WRITE DEF: walking skeleton — the first story of a greenfield project: the smallest
slice usable end to end, through every layer, rather than the most important feature.
It proves the foundation works before the backlog grows. Companion terms: `story`,
`foundation`, `backlog`.

WRITE DEF: variant (pack) — one concrete, frozen way of doing a substrate (`classic`,
`oma`, `hexagonal-global`, or a house hybrid). It is the pack's identity:
`pack` names the variant, `technology`/`family` name the substrate. Two variants of a
family are incompatible; the pack's `drift` rules detect the other one. A family may
have as many variants as real styles; if the style does not exist in the library, it is
detected, declared and **built** as a new variant pack (never improvised per project).

WRITE DEF: workflow — the state of data, and every transformation of it, over time; a
state/dimension, not a layer.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the lexicon is consistent when every term has exactly one sense, no term
duplicates another, and every term used across the corpus resolves here.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when the lexicon is unambiguous and complete for
the corpus; FAIL otherwise, naming the ambiguous or missing term.

### SECTION 03-REFERENCES

WRITE INFO: Definitions unified from `03-definitions/*.md` (one term per file) into
this single document. The individual files were removed; this document is the sole
source of truth for the lexicon.
