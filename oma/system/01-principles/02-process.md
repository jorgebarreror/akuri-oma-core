---
file: 02-process.md
doc-type: PROCESS
level: L1
area: A1
position: 2
title: AKURI_OMA_PROCESS
summary: The authoring pipeline (manifest → tech-stack → instances → deployment →
  rules → features), the task process, the delivery flow (base statement → backlog →
  story → pair), and the three L4 citizens (Rule, How-To, Orchestrator) with their
  frontier of offices.
---

# Process — The Authoring Pipeline

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: This document states how a project is born and how a task is executed.
It refines the heart (`00-akuri-oma-system.md`) and the metamodel (`01-metamodel.md`).

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to know the pipeline and the process; applied in
USE_MODE=CONSTRUCT to author a project top-down or reverse-engineer one bottom-up.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL (L1). No technology is owned at this level.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=TOP_DOWN_PIPELINE (manifest → tech-stack → instances →
deployment → rules → features); reversed to bottom-up for an existing project.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=THREE_CITIZENS (Rule governs · How-To constructs ·
Orchestrator assembles); DESIGN_PATTERN=ONE_WAY_DEPENDENCY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-AUTHORING-PIPELINE

WRITE INFO: follow this order. Each step produces a fixed artifact at its level.
Nothing is built that does not serve the project's purpose within scope (the golden rule).

WRITE INFO: the pipeline is:
  | # | Step | Artifact | Level |
  |---|------|----------|-------|
  | 1 | Manifest | the project's purpose + scope; the source of truth | L2 `00-project-manifest.md` |
  | 2 | Tech-stack | declared elements (element-ids) + versions, per layer | L3 `01-tech-stack/<layer>/<tech>/<tech>-<major>.md` |
  | 3 | Instances | the concrete deployment of each technology in the repo | L4 `02-instance-pool/<layer>/<tech>.md` |
  | 4 | Deployment | per-environment docs | L2 `03-deployment/<env>/<env>.md` |
  | 5 | Rules | the bricks that determine how things are done | L1–L5 `04-rules/<rule>.md` |
  | 6 | Features | the mechanism that describes WHAT is built (requirement + vertical trace) | L2 `05-features/<feature>/{README.md,vertical.md}` |

WRITE INFO: steps 1-5 are the blueprint: intent, technology, instances, environment and rules. Step 6 is NOT a planning step: the feature corpus grows one vertical slice at a time and MUST NOT be specified ahead. See `00-akuri-oma-system.md` SECTION 02-DELIVERY-PARADIGM.

WRITE INFO: the blueprint also includes the foundation: one empty skeleton per declared technology and an empty database, with no feature code. It is the physical start of A3, not a feature.

WRITE INFO: a project that already exists is reverse-engineered: build these docs
bottom-up from the real code, so declarations match reality. The real application is
the source of truth; a stale declaration is corrected to match it.

WRITE INFO: the pipeline artifacts are COCOLOCABLE. A project MAY author them inside
its own A3 repo under `.akuri/` (same names: `00-manifest/`, `01-tech-stack/`,
`02-instance-pool/`, `04-rules/`, `05-features/`, plus `rules/`, `rulesets/`, `tools/`
and `docs/epics/` for the functional documentation). A2 then keeps only the pointer
(`repo-location` + `akuri-root`) in `03-projects/projects.yaml`. External artifacts resolve
LOCAL-FIRST (see `01-metamodel.md` SECTION 06).

### SECTION 02-THE-PROCESS

WRITE INFO: a task is executed in six steps:
  1. Instruct — the user gives an instruction.
  2. Select — gather the L1..L5 docs that govern the topic (rule 10).
  3. Prune — everything out of scope is not read.
  4. Plan — build the plan strictly from the selected hierarchy. For a construction
     task at instance level, the plan is the orchestrator of the composite action
     (SECTION 04).
  5. Execute — probabilistic results are submitted to the deterministic tool before
     acceptance (rule 9).
  6. Audit — deterministic validation checks the result; a failure is a model bug or
     a code bug, fixed accordingly.

### SECTION 03-RULES-VS-FEATURES

WRITE INFO: Rules (pipeline step 5) are the most important construct: the bricks that
determine, probabilistically and deterministically, HOW things are done. A1 holds the
DIRECTIVE as a conceptual document (`04-directives/<directive>.md`); its enforcing
RULE — with its gate — is implemented in A2, per project: probabilistic proposes
(`propose-<rule>.md`); deterministic guarantees at the concern's own gate (rule 9).
Each rule declares its gate. Rules compose into two pipelines using the same bricks:
build (assemble) and audit (verify).

WRITE INFO: Features (pipeline step 6) describe WHAT is built. Every feature is a
folder with TWO documents (`README.md` = requirement, `vertical.md` = the
persistence → backend → frontend trace), all using the SAME set of functionalities
(see `04-features.md`). The build/audit ladders are NOT feature documents — they are
the per-technology orchestrators and their deterministic checkers.

### SECTION 04-THREE-CITIZENS

WRITE INFO: at L4 (per-technology) the build is governed by THREE citizen kinds with
distinct offices, not by rules alone (a prior model wrongly converted everything into
rules):

WRITE INFO: the three citizens are:
  | Citizen | Office | Carries |
  |---------|--------|---------|
  | Rule | an invariant that governs | its gate (structure/connection/test); `propose-<rule>.md` + `check-<rule>.py` |
  | How-To | an atomic, predictable construction of ONE artifact | its form-fields + proposer + deterministic checkpoint (+ tests where they apply) |
  | Orchestrator | verifies preconditions, then invokes how-tos in order and assembles the composite action; bundles the governing rules per step | precondition checklist + ordered invocation + bundled rule(s) |

WRITE INFO: the orchestrator is a ROLE inside L4, not a level (it does not add to
L1..L5). It is what makes a principal entity built completely and uniformly (entity →
standard CRUD → standard workflow → ports → adapters → use-cases → controllers →
tests → swagger → documentation) WITHOUT building everything-at-once waste:
progressive by entity, each step a verifiable, rule-bundled how-to.

### SECTION 05-THE-FRONTIER-OF-OFFICES

WRITE RULE: the three citizens have DISTINCT offices, and no citizen may perform
another's office. A rule GOVERNS (constrains): it never constructs and never
assembles. A how-to CONSTRUCTS: the ONLY citizen that builds an artifact, atomically.
An orchestrator ASSEMBLES: verifies preconditions, invokes how-tos in order, bundles
the governing rules per step; it never constructs directly and never enforces a rule
directly. — MUST

WRITE RULE: a rule is never used directly by an orchestrator. The dependency flow is
strictly one-directional and acyclic: `orchestrator ──invokes──► how-to
──runs-within──► rule`. — MUST

WRITE INFO: an orchestrator does NOT call a rule's gate (`check-<rule>.py`) as a step
of its own, and does not re-state an invariant as if it were the rule's author. It
BUNDLES the rule with the invoked step: the step RUNS WITHIN the invariants that
govern it.

WRITE INFO: the only checker an orchestrator owns is its OWN
`deterministic/check.py` — the orchestrator's gate (precondition + Socratic
sufficiency + conformance of its own doc), which is NOT a rule.

WRITE RULE: a rule never invokes a how-to or an orchestrator; a how-to never invokes
an orchestrator and never re-authors or checks a rule as a substitute for its own
checkpoint. — MUST

### SECTION 06-THE-MECHANISM-OF-GUARANTEE

WRITE INFO: a how-to does NOT validate rules. It constructs ONE artifact WITHIN the
rules that govern it. The rules are cited by the how-to as the normative context it
builds inside; they are never executed by the how-to. This gives TWO distinct moments
of guarantee, in two distinct places:

WRITE INFO: the two moments are:
  | Moment | Who | What it guarantees | Reports |
  |--------|-----|--------------------|---------|
  | 1. During the build | the how-to's own gate (`deterministic/check.py` / `build.py`) | the INDIVIDUAL artifact was constructed correctly (it embeds partial conformity with a,b,c) | the artifact: builder exit 0 + its own verifications |
  | 2. At the end (audit pipeline) | each `check-<rule>.py` runs AS AN AUDITOR over the whole built tree | a,b,c / e,f,g held across the assembled result, reported individually | exit 0/1 PER RULE |

WRITE INFO: the orchestrator reports STEPS (`invoked how-to-1 (PASS) → how-to-2
(PASS) → …`); the rules do NOT report inside the orchestrator — they report in the
audit pipeline. The orchestrator does not act as a rule-auditor: it ASSEMBLES, the
rules AUDIT what was assembled.

WRITE RULE: a step that only verifies without constructing is NOT a how-to: it is the
orchestrator's OWN `deterministic/check.py` (its precondition/result gate) or an
audit-pipeline step. Auditing IS verifying rules; a verification with no rule has no
criterion, hence no sense. — MUST

WRITE RULE: every artifact falls under at least the stack's basal rules
(`canonical-files`, `source-layout`, naming); a how-to with no rules at all does not
exist — only how-tos with no ADDITIONAL specific rules beyond the basal ones. — MUST

WRITE INFO: control — every step is gated → a failing step STOPS the pipeline (never
skipped to reach the last one). Coverage — the orchestrator's bundled-rules column is
the DECLARATION; the audit pipeline is the MECHANICAL GUARANTEE. The final compliance
gate (`check-compliance.py` against the spec's machine-checkable contract) proves the
composite artifact matches A2; a mismatch fixes A2 or the builder A3, never the artifact.

### SECTION 07-DOCUMENTATION-IS-LIVING

WRITE RULE: a design change is documented before touching DB/code (document-first). — MUST

WRITE RULE: everything in English: code, comments, and docs; bilingual text only as
`en: | es:` where explicitly needed. See `../04-directives/language.md`. — MUST

WRITE RULE: duplicated or contradictory docs are invalid; one source of truth per topic. — MUST

WRITE RULE: declared reality MUST match built reality; a mismatch is a model bug,
fixed in the docs — a project records only L3–L5 punctual local deviations in its
own `.akuri/`, never contradicting L1 or L2. — MUST

### SECTION 08-THE-DELIVERY-FLOW

WRITE INFO: an idea reaches code through three phases. Each phase answers one
question, produces the next phase's input, and closes with human approval:
  | Phase | Question | Produces | Never |
  |-------|----------|----------|-------|
  | Backlog | what | a short, ordered list of one-line vertical stories | criteria, estimates, technical stories |
  | Story | what exactly | 2–3 acceptance criteria as data, a plan of ≤5 steps, and the out-of-scope fence | code, file paths, architecture |
  | Pair | how | one test → red → minimum code → green, then the turn is yielded | commits, invented scope, an edited test |

WRITE RULE: each phase MUST stop for human approval before the next one starts; the
agent never advances a phase on its own. Ambiguity is asked, never filled. — MUST

WRITE RULE: a story MUST deliver value on its own and cut through every layer; its
actor MUST be a real user, never the developer, the system or the database;
infrastructure is built inside the first story that needs it. — MUST

WRITE RULE: the first story of a greenfield project MUST be the walking skeleton —
the smallest slice usable end to end. — MUST

WRITE INFO: refinement is just in time: only the story in hand gets acceptance
criteria and a plan; the rest of the backlog stays one line. The work artifacts
(backlog list, ephemeral in-flight sheet), their fields, thresholds and gates are
specified by the work-layer methodology (an A2 specification); this section states the
flow, that methodology guarantees it. The agent's boundaries during the flow are
`03-rules.md` SECTION 05.

WRITE RULE: the test list (names and level) MUST be approved before any code is
written; an acceptance criterion that cannot be automated is declared as manual
verification at that same moment, never at the end. — MUST

WRITE RULE: once the story and its test list are approved, the agent MUST execute the
approved plan without intermediate approvals; it stops only at a declared stop — an
unplanned design decision, unrequested scope, a test change to pass, two attempts
without green, or an exceeded budget — or at the end of the plan. — MUST

WRITE INFO: the simplest thing that meets the criteria wins. A pattern, abstraction
or refactor is only proposed on a concrete signal already present in the code, and the
human decides; it is never provisioned for the future.

### SECTION 09-FROM-A-BASE-STATEMENT-TO-A-BACKLOG

WRITE INFO: the input of the flow is a base statement: an idea in the user's words.
The intake turns it into a backlog of one-line stories and designs nothing.

WRITE RULE: the agent MUST ask what it does not know, one question at a time, each
with a proposed answer; it MUST NOT invent a requirement, a rule or a scope to fill a
silence. — MUST

WRITE RULE: the questions MUST be about what is expensive to change — who the users
are and whether they are separated (multi-tenant), who may do what (roles and
permissions), whether work must survive offline or synchronize, and whether language
or currency varies — and the agent MUST NOT design those answers at intake; the story
that needs them decides them. — MUST

WRITE RULE: for a new project the intake MUST fix only the stack; architecture,
models and layers are not discussed at intake. — MUST

WRITE RULE: the base statement MUST be sliced by value into vertical stories, each one
line ("as a real actor, I want an action, so that a benefit"), and never by layer: a
model, a table, a schema or an endpoint is not a story. — MUST

WRITE RULE: the order MUST be a declared list; priority numbers, estimates and
acceptance criteria MUST NOT be written at intake — criteria arrive only when the
story is refined. — MUST

WRITE RULE: a dependency MUST be declared only when a story makes no sense without
another: the order is the data, the dependency is the constraint. — MUST

WRITE INFO: the list is deliberately short: adding a story later is cheaper than
maintaining one nobody needs. A question the human cannot answer blocks that story —
it stays pending with its question recorded and never enters refinement open.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document is consistent when every artifact of the pipeline sits at
its declared level, the three citizens keep distinct offices, and the dependency flow
`orchestrator → how-to → rule` is acyclic.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when the pipeline, the process, the citizens and the
guarantee mechanism hold; FAIL otherwise, naming the violated rule.

### SECTION 03-REFERENCES

WRITE INFO: Heart `00-akuri-oma-system.md` · Metamodel `01-metamodel.md` · Rules
`03-rules.md` · Features `04-features.md` · Guidelines
(form-templates) `../02-how-to/`.
