---
file: 03-rules.md
doc-type: RULES
level: L1
area: A1
position: 3
title: AKURI_OMA_RULES
summary: What a rule is (a single atomic invariant), how it is stored, how rules
  compose into build/audit/fix pipelines, the first rule of a technology, and the
  agent operating boundaries.
---

# Rules — The Bricks of the System

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: This document states HOW things are done, by rule. Rules are one of the
three L4 citizens (Rule · How-To · Orchestrator) — see `02-process.md` SECTION 04.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to know what a rule is; applied in
USE_MODE=CONSTRUCT to author one and in USE_MODE=AUDIT to verify its gate.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL (L1). No technology is owned at this level.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULE_AS_BRICK (rules compose into pipelines).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_RULE_ONE_DOCUMENT; DESIGN_PATTERN=PROXIMITY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-WHAT-A-RULE-IS

WRITE INFO: a rule is a single, atomic invariant — a normative statement of what must
(or must not) happen. It is MUST wherever it applies; a rule that is not MUST is not
a rule. It can be prose or a reference to a deterministic tool.

WRITE RULE: a rule is ATOMIC — it governs exactly ONE thing. A statement that governs
two things is two rules, never one. — MUST

WRITE RULE: a rule GOVERNS (constrains); it does NOT construct. Construction is the
office of the how-to; assembling complex construction is the office of the
orchestrator. A rule, a how-to, and an orchestrator live at the SAME level (L4
per-technology) as citizens with distinct offices. — MUST

WRITE RULE: the frontier of offices — a rule is NEVER used directly by an
orchestrator. The flow is strictly `orchestrator → invokes → how-to → runs-within →
rule`. An orchestrator bundles the governing rules per step (the step RUNS WITHIN
them); it never calls a rule's gate as a step of its own. The only checker an
orchestrator owns is its own `deterministic/check.py`. See `02-process.md`
SECTION 04 and the glossary terms `how-to` / `orchestrator`. — MUST

WRITE RULE: each rule declares its level of authority (L1..L5) and its scope. — MUST

WRITE RULE: state it as one line; mark it MUST / MUST NOT / MAY / ONLY-FOR. — MUST

WRITE RULE: prefer the tool-reference for standard work — a template/script
guarantees and spares words; use prose only for the exceptional. — MUST

WRITE RULE: every rule declares its gate (rule 9): architecture (structure-checker),
engineering (connection-checker), test (behavior-gate), or a combination. The gate is
the deterministic guarantee of that rule. — MUST

WRITE INFO: rules may coexist and contradict each other (e.g. `UPPER_SNAKE` vs
`snake_case`) — the user/context selects ONE per situation; that is NOT a model bug.
What never competes is the level of authority.

WRITE RULE: when invoked within a how-to/orchestrator, the governing rules are
BUNDLED with the step (rule 9 / `02-process.md` SECTION 04): a construction step
runs inside the module/instance invariants. — MUST

### SECTION 02-STORAGE

WRITE INFO: A1 holds the DIRECTIVE — a conceptual document
(`04-directives/<directive>.md`) that states, at one level and with a category and a
scope, the normative content (MUST / MUST NOT / MAY). A directive is conceptual: it
carries NO gate.

WRITE INFO: the RULE — the atomic invariant WITH its deterministic gate — lives where
it is applied: in A2, per project and per technology, next to the artifact it verifies.
A rule implements a directive (or a technology requirement); a directive may be
enforced by one or more rules.

WRITE RULE: proximity — the guarantee sits next to what it guarantees, in A2, next to
the artifact it verifies. — MUST

WRITE INFO: companion directive `../04-directives/explicit-beats-heuristic.md` —
"declare, don't infer" — sits at this same L1 level: where a thing CAN be declared (its
kind, level, classification or normative attribute), it is DECLARED on the artifact;
inference only proposes, never authorizes.

WRITE INFO: the rules of a technology are A2 specification: they live with the
project's tech-stack, one set per technology. Equivalent rules exist side by side and
NEVER mix. Example: an Angular file name is `kebab-case`; a React file name is
`UpperPascalCase`. Both rules exist; each applies ONLY inside its own technology.

WRITE RULE: two rules that would contradict are not a contradiction when they are
scoped to different technologies; each is evaluated only within the technology (and
instance) that selects it. — MUST

### SECTION 03-TWO-PIPELINES

WRITE INFO: rules compose into pipelines over the same bricks:
  - Build pipeline: the ordered ladder that ASSEMBLES a slice — `analyze → scaffold →
    generate → connect → test`. Each step is gated by its `check-*.py`.
  - Audit pipeline: the same bricks, now as auditors, VERIFYING the built result
    across the whole tree.
  - Fix pipeline: build-then-reverify over the same bricks, applied when an audit step
    fails.

WRITE INFO: a single rule proposes during build and guarantees during audit — the
materialization of L1 rule 9.

WRITE INFO: two moments of guarantee (the rule's report happens in the audit, not in
the orchestrator). A rule is NEVER executed by an orchestrator or by a how-to. During
the build, the how-to CONSTRUCTS the artifact within the rule's invariant, and the
how-to's OWN gate verifies the individual artifact. The rule's own `check-<rule>.py`
runs later, in the audit pipeline, as an auditor over the whole built tree, and
reports exit 0/1 per rule. The orchestrator reports steps; the audit reports rules. A
step that only verifies without constructing is not a how-to — it is the
orchestrator's own gate or an audit-pipeline step (auditing IS verifying rules; a
verification with no rule has no criterion). See `02-process.md` SECTION 04.

### SECTION 04-FIRST-RULE-OF-A-TECHNOLOGY

WRITE INFO: the first rule of a technology is its `canonical-files.md` whitelist —
the files/folders the tech owns, never renamed, never reported as naming violations.
Renaming a technology-native or corpus file is a violation of the whitelist, not a
naming rule.

### SECTION 05-AGENT-OPERATING-BOUNDARIES

WRITE INFO: formal directive artifact: `../04-directives/agent-builds-human-runs.md`.
This directive governs how an AI agent interacts with the machine it changes. It is
transversal (L1): it applies to every technology and every instance (Nest, Angular,
Flutter, …) because it protects the boundary between the agent and the operator.

WRITE RULE: the agent MUST NOT attempt to run or start the application on the
predefined dev port (e.g. `3000`, `4200`, `8080`) — the operator is ALWAYS running the
app on that port, so the attempt fails with `EADDRINUSE` or, worse, fights the
operator's process. — MUST NOT

WRITE RULE: the agent MUST NOT verify behavior at runtime by booting or live-probing
the application (start, HTTP `curl`, watchers). Runtime verification is the operator's
job, in a separate terminal; even on a free port it is not needed for the agent's
duty. — MUST NOT

WRITE RULE: the agent's verification duty ends at compile + build: run the tech's
declared gate (`tsc --noEmit`, `nest build`, `ng build`, `flutter analyze`/`flutter
build`) and confirm exit 0. — MUST

WRITE RULE: if a change's gate is not a compile/build-able artifact (docs, specs),
the agent's duty is the co-located deterministic checker of that artifact; still no
runtime probing. — MUST

WRITE RULE: the agent MUST clean up any temporary module/artifact it used for
verification (sandbox modules, wiring edits) before finishing, leaving the workspace
as found except the intended change. — MUST

WRITE RULE: the agent MAY run the project's isolated automated test harness (own
disposable database, own ports, headless browser) to iterate the tests; the operator
runs the final e2e and approves. — MAY

WRITE RULE: the agent MUST NOT create commits; it proposes the message and keeps
functionality and refactoring in separate changes. — MUST NOT

WRITE RULE: the author of a change MUST NOT be its reviewer; review runs in a clean
context, by another provider or session. — MUST

### SECTION 06-THE-RULESET

WRITE INFO: a RULE is atomic (it governs ONE thing). A RULESET is a NAMED selection of
rules: the body of gates that must be satisfied for an artifact of a given kind to be
valid in a context (a technology, an artifact kind, an instance). It is NOT a
procedure — it only declares which gates apply.

WRITE RULE: a RULESET is composed by reference (RULE_IDs), never by repeating rule
text; one source of truth per rule. — MUST

WRITE RULE: a RULESET never mixes technologies: an Angular ruleset and a React
ruleset are separate and disjoint. — MUST

WRITE INFO: applying a RULESET is the job of a procedure: it iterates the ruleset and
invokes each rule's gate with the current action:
  - LOOP over ${ruleset}: INVOKE --rule=${item} --action=create END (audit and fix alike)

WRITE INFO: the context selects which RULESET applies (technology + artifact kind),
and each technology's rules are only ever evaluated within their own technology.

WRITE INFO: author a RULESET as the doc-type RULESET of the generic form-mechanism
`../02-how-to/how-to-write-a-document/` (its contract lives in `doc-types.json`).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a rule is valid when it is one line, marked MUST/MUST-NOT/MAY, tied to a
level and a gate, and never used directly by an orchestrator.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when every rule meets the above; FAIL otherwise,
naming the rule.

### SECTION 03-REFERENCES

WRITE INFO: Heart `00-akuri-oma-system.md` (rules 8, 9) · Metamodel `01-metamodel.md`
SECTION 02–03 · Guideline (form-template) `../02-how-to/how-to-write-a-document/` ·
Glossary `../03-definitions/README.md` (term `rule`).

WRITE INFO: a project records local deviations in its own `.akuri/`; L1 and L2 admit none.
