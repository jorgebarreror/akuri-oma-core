---
file: 02-methodology.md
doc-type: METHODOLOGY
level: L1
area: A1
position: 2
title: AKURI_OMA_METHODOLOGY
summary: The authoring pipeline (manifest → tech-stack → instances → deployment →
  rules → features), the task process, and the three L4 citizens (Rule, How-To,
  Orchestrator) with their frontier of offices.
---

# Methodology — The Authoring Pipeline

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

WRITE INFO: a project that already exists is reverse-engineered: build these docs
bottom-up from the real code, so declarations match reality. The real application is
the source of truth; a stale declaration is corrected to match it.

WRITE INFO: the pipeline artifacts are COCOLOCABLE. A project MAY author them inside
its own A3 repo under `.akuri/` (same names: `00-manifest/`, `01-tech-stack/`,
`02-instance-pool/`, `04-rules/`, `05-features/`, plus `rules/`, `rulesets/`, `tools/`
and `docs/epics/` for the functional documentation). A2 then keeps only the pointer
(`repo-location` + `akuri-root`) in `03-projects/<p>/`. External artifacts resolve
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
fixed in the docs — unless genuinely exceptional, then via an override. — MUST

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
`03-rules.md` · Features `04-features.md` · Overrides `05-overrides.md` · Guidelines
(form-templates) `../02-how-to/`.
