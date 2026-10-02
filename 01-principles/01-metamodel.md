---
file: 01-metamodel.md
doc-type: METAMODEL
level: L1
area: A1
position: 1
title: AKURI_OMA_METAMODEL
summary: The five levels of authority (L1..L5) and the three operational areas
  (A1..A3) — the two orthogonal axes — plus the core concepts and the five
  no-competition rules A-E.
---

# Metamodel — Levels of Authority and Core Concepts

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: This document fixes the five levels of authority and the concepts that
belong to each. It refines the heart (`00-akuri-oma-system.md`) and is refined only
by lower levels, never contradicted.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to place any rule, document, or decision at its
exact level and area. Applied in USE_MODE=AUDIT to detect a level or area violation.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL (L1). No technology is owned at this level.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=TWO_AXES (authority levels L1..L5 + operational areas A1..A3).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=STRICT_BY_DEFAULT; DESIGN_PATTERN=NO_COMPETITION.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-FIVE-LEVELS

WRITE RULE: every rule, document, and decision belongs to exactly one level — its
decision scope. Levels never compete; a lower level refines, never contradicts, a
higher one. A contradiction between levels is a model bug. Precedence: L1 > L2 > L3 > L4 > L5. — MUST

WRITE INFO: levels (L1..L5) are the conceptual axis (the decision scope of a rule).
They are distinct from the operational areas (A1..A3), the physical arena — see
SECTION 05. Never conflate the two axes.

WRITE INFO: the five levels are:
  | Level | Name | Owns | Does NOT touch |
  |-------|------|------|----------------|
  | L1 | Principles | universal, tech-neutral rules; the lexicon | any project / technology / instance decision |
  | L2 | Project | what THIS project builds; manifest; rules by layer | concrete technology / instance specifics |
  | L3 | Tech-stack | how to write with a technology; version; canonical inventory | a concrete instance's specifics |
  | L4 | Instance | how ONE declared instance does things | universal / transverse concerns |
  | L5 | Internal environment | one inner folder of an instance | everything outside that folder |

### SECTION 02-THE-RULES

WRITE RULE: strict by default; a genuine exception needs a first-class override within a declared scope. — MUST

WRITE RULE: a rule that is not MUST is not a rule; mark every rule MUST / MUST NOT / MAY / ONLY-FOR. — MUST

WRITE RULE: the more specific rule prevails within its declared scope; it never rescinds a more general rule globally (that is an override). — MUST

WRITE RULE: every rule lives at exactly the level it governs — never hoisted up or buried down, so a rule is obeyed by level. — MUST

WRITE RULE: every rule declares its gate (rule 9): architecture (structure-checker), engineering (connection-checker), test (behavior-gate), or a combination; the gate is the deterministic guarantee of that rule. — MUST

### SECTION 03-THE-NO-COMPETITION-RULES

WRITE RULE: A — Unique owner — every topic has exactly one owning level. — MUST

WRITE RULE: B — No vertical contradiction — lower specializes, never contradicts higher. — MUST

WRITE RULE: C — No down-delegation — higher does NOT touch topics better handled at lower. — MUST

WRITE RULE: D — No leakage from above — level N writes level-N decisions, not how they are implemented. — MUST

WRITE RULE: E — Traceability — each rule declares its level. — MUST

### SECTION 04-THE-CORE-CONCEPTS

WRITE INFO: each concept lives at a level:
  | Concept | Definition | Level |
  |---------|-----------|-------|
  | feature | WHAT the system must do; realized by workflows, decomposed into functionalities | L2 |
  | functionality | totally vertical unit of a feature: persistence → backend → frontend → back | L2 |
  | architecture | WHERE + HOW: placement per layer + structure | L2 |
  | engineering | does-it-work: concrete logic and wiring that connects placed elements; the connections gate | L2 |
  | test | deterministic behavior-gate: the suite that verifies the system produces predictable results for given inputs | L2 |
  | build | ordered ladder of rule-bricks that ASSEMBLE a feature | L2 |
  | audit | ordered ladder of deterministic rules that VERIFY a feature | L2 |
  | workflow | the state of data and every transformation of it over time (a dimension, not a layer) | L2 |
  | directive | a conceptual normative statement at one level (A1); no gate; enforced by rules in A2 | level-specific |
  | rule | an atomic invariant WITH a deterministic gate; lives where it is applied (A2) | level-specific |
  | ruleset | a named selection of rules: the gates that must be satisfied for an artifact to be valid in a context; NOT a procedure | level-specific |
  | how-to | atomic, predictable procedure that constructs ONE artifact (proposer + deterministic checkpoint) | level-specific |
  | orchestrator | verifies preconditions, invokes how-tos in canonical order, assembles the composite action, bundles governing rules per step; a ROLE in L4, not a level | L4 |
  | override | first-class artifact that directs a strict rule within a declared scope | any level |
  | stack | declared engineering elements (element-ids) + their technologies/versions | L3 |
  | instance | one concrete deployment of a technology in a project | L4 |
  | akuri | the colocated folder (`<repo>/.akuri/`) that hosts a project's documentation AND the data of the methodology tools (manifest, tech-stack, instance-pool, rules, rulesets, tools, docs); discovered LOCAL-FIRST by the external artifacts | L2..L5, area A3 |
  | colocated-corpus | the principle that a project's docs/declarations live inside the project (`.akuri/`), versioned with its code, not in an external folder | L1 (see SECTION 06) |
  | local-first | the resolution order every external artifact uses: the project's `.akuri/<section>` before A2 | L1 (see SECTION 06) |
  | component | a self-describing unit the engine interacts with (methodology, registry, engine, knowledge pack, project), exposing a manifest with kind + version + capabilities | L1 (see SECTION 07) |

### SECTION 05-THE-OPERATIONAL-AREAS

WRITE INFO: while levels L1..L5 fix the decision scope of every rule, the operational
areas fix the physical arena where the system operates — a second, orthogonal axis.
Everything in the system lives in exactly one arena.

WRITE INFO: the three operational areas are:
  | Area | Name | Office | May Contain | Example (real) |
  |------|------|--------|-------------|----------------|
  | A1 | Methodology | governs | the immutable L1 principles + support (how-tos, definitions) | `akuri-oma-system/` |
  | A2 | Specifications | declares | the specifications: methodologies (general), technologies (usage), projects (per-project POINTERS) | `akuri-oma-specifications/` |
  | A3 | Execution | builds / is-the-truth | the real code, its L5 internal rules, the built reality, and its colocated `.akuri/` (project corpus + declarations) | `invesnetwork-monorepo/` |

WRITE INFO: A1 Methodology is the system itself: how we do things. It holds the
principles and the support corpus. It governs; it never declares a concrete project
or builds code.

WRITE INFO: A2 Specifications declares the specifications: the guide of how to do
things and how to ensure building/auditing/fixing satisfies the rules. Three sections:
`01-methodologies` (POINTER to the methodologies pack), `02-technologies` (how we use
a technology; POINTERS to the technology packs), `03-projects` (per-project POINTERS).
A2 queda **fragmentada**: it no longer holds the general methodologies nor the
per-project corpora; it only declares WHERE things live (`repo-location` +
`akuri-root` for projects, `pack` + `path` for packs) and the global spec registry. It
declares; it never builds code and never invents methodology.

WRITE INFO: A3 Execution is one area per real codebase: the built reality. It builds
and is the source of truth for what actually exists. It hosts the instance's L5 rules
and the code; it never re-declares planning (that belongs to A2).

WRITE RULE: the focus rule — every artifact belongs to exactly one arena and is
authored/verified there: A1 ends at the methodology; A2 declares, it does not build;
A3 is the real code and does not re-declare planning. — MUST

### SECTION 06-THE-COLOCATED-CORPUS (`.akuri`)

WRITE INFO: a project MAY keep its documentation AND the data of the Akuri-OMA tools
colocated inside its own A3 repo, under a `.akuri/` folder. That folder interacts with
every other layer and with the external artifacts:

| `.akuri/` holds | Level of its content | Consumed by |
|---|---|---|
| `00-manifest/` | L2 | A2 pointer (registry) · engine |
| `01-tech-stack/` | L3 | `oma_select` / `oma_context` |
| `02-instance-pool/` | L4 | `oma_instances` |
| `rules/` `rulesets/` | L2..L5 | `oma_context` / `oma_select` |
| `tools/` | L2..L5 | `oma_check` / `oma_build` |
| `docs/epics/` (functional documentation) | L2 | the documentation pack (`doc_*`) |
| `03-real-value/` `04-testing/` | L2 | technical documentation · gates |

WRITE RULE: LOCAL-FIRST — every external artifact (the engine, the packs, the
documentation gates) MUST discover a project's colocated `.akuri/` before falling back
to A2-held declarations. The A2 pointer resolves `<repo-location>/<akuri-root>`. A
project without a declared pointer falls back to A2. — MUST

WRITE RULE: A2 ↔ `.akuri` coherence — when a project colocalizes its corpus, A2 keeps
only the pointer (`repo-location` + `akuri-root`) and the global spec corpus
(`01-methodologies`, `02-technologies`); the per-project declarations and docs live in
A3 `.akuri/` and are the source of truth for that project. A stale A2 pointer is
corrected to match it, never by bending the project. — MUST

WRITE RULE: coherence A2 ↔ A3 — A2's declarations MUST match A3's reality (versions,
instance locations, module organization). The real application (A3) is the source of
truth; a stale A2 declaration is corrected to match it, never adjusted by bending A3.
A persistent mismatch is a model bug (fixed in A2) or, only if genuinely exceptional,
a scoped override. — MUST

WRITE INFO: the three arenas are NOT three levels — they are the physical homes of
those levels. A1 hosts L1 (and the tech-neutral support); A2 hosts the L2..L4
specifications (methodologies, technologies, project POINTERS); A3 hosts L5, the code
and, when a project colocalizes, its `.akuri/` (which physically hosts L2..L4 content
discovered LOCAL-FIRST). The arena is the folder boundary; the level is the authority
of what lives inside it. Both axes always apply.

### SECTION 07-THE-COMPONENT-MODEL

WRITE INFO: every artifact the engine interacts with is a COMPONENT: a self-describing
unit exposing a manifest (`manifest.yaml` or `pack.yaml`) with `schemaVersion`, `kind`,
`version` and `capabilities`. ONE engine (`akuri-oma-mcp`) discovers and composes every
component — the packs by globbing `*/pack.yaml`, the rest by declared roots. The kinds:

| kind | Component | Nature |
|---|---|---|
| `methodology` | A1 `akuri-oma-system/` | the governance root; normative corpus the engine consumes; governs the engine |
| `registry` | A2 `akuri-oma-specifications/` | the global cross-project index (WHERE everything lives) |
| `engine` | `akuri-adl/` · `akuri-pseudocode/` · `akuri-oma-mcp/` | executable; owns a language (adl, pseudocode) or the composition access point |
| `technology` · `documentation` · `design` · `methodologies` | `akuri-packs/<slug>/` | knowledge packs: DATA composed by the engine |
| `project` | `A3/<repo>/.akuri/` | per-project declarations (manifest, tech-stack, instances, rules) |

WRITE RULE: ONE MECHANISM — every component self-describes with a manifest and is
discovered by the single engine. Adding a component is adding a self-describing folder
or root; the engine needs no new code. — MUST

WRITE RULE: nature is NOT flattened — a `methodology` component governs and is never
composed as a knowledge pack; an `engine` component executes and is consumed but never
governed by A1 (heart rule 11). Only `kind: technology|documentation|design|methodologies`
are knowledge DATA. — MUST

WRITE INFO: A2's scope is the GLOBAL INDEX — it resolves every name to a location:
project → its repo + `.akuri/` root, technology → its pack + version, methodology → the
methodologies pack. The project's `.akuri/` is PER-PROJECT scope (what THIS project
declares). The two scopes are distinct and never conflated: a project cannot resolve
cross-project names from its own `.akuri/`; A2 cannot know a project's local decisions
better than its `.akuri/`.

WRITE RULE: A2 = declarative registry — A2 stays as the declared index (legible, single
source of truth for where things live); the engine may also auto-discover (packs by
`pack.yaml`, projects by `repo-location` + `akuri-root`), but the registry wins on
ambiguity. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: every rule above is MUST. A lower-vs-higher contradiction, a topic with
two owning levels, or an artifact that carries two arenas is a model bug.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when every rule, document and decision sits at one
level and one arena with no competition; FAIL otherwise, naming the offending rule.
