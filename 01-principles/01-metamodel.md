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

WRITE RULE: L1 and L2 admit no exceptions: a mismatch is fixed by correcting the declaration, never by overriding it. A project MAY record one punctual local deviation in its own `.akuri/`, scoped to L3–L5, and it MUST NOT contradict L1 or L2. — MUST

WRITE RULE: a rule that is not MUST is not a rule; mark every rule MUST / MUST NOT / MAY / ONLY-FOR. — MUST

WRITE RULE: the more specific rule prevails within its declared scope; it never rescinds a more general rule globally (that would contradict L1 or L2). — MUST

WRITE RULE: every rule lives at exactly the level it governs — never hoisted up or buried down, so a rule is obeyed by level. — MUST

WRITE RULE: every rule declares its gate (rule 9): architecture (structure-checker), engineering (connection-checker), test (behavior-gate), or a combination; the gate is the deterministic guarantee of that rule. — MUST

### SECTION 03-THE-NO-COMPETITION-RULES

WRITE RULE: A — Unique owner — every topic has exactly one owning level. — MUST

WRITE RULE: B — No vertical contradiction — lower specializes, never contradicts higher. — MUST

WRITE RULE: C — No down-delegation — higher does NOT touch topics better handled at lower. — MUST

WRITE RULE: D — No leakage from above — level N writes level-N decisions, not how they are implemented. — MUST

WRITE RULE: E — Traceability — each rule declares its level. — MUST

### SECTION 04-THE-CORE-CONCEPTS

WRITE INFO: definitions of these concepts live in `../03-definitions/README.md`; this table assigns their level.

WRITE INFO: each concept lives at a level:
  | Concept | Level |
  |---------|-------|
  | feature | L2 |
  | functionality | L2 |
  | architecture | L2 |
  | engineering | L2 |
  | test | L2 |
  | build | L2 |
  | audit | L2 |
  | workflow | L2 |
  | directive | level-specific |
  | rule | level-specific |
  | ruleset | level-specific |
  | how-to | level-specific |
  | orchestrator | L4 |
  | stack | L3 |
  | instance | L4 |
  | akuri | L2..L5, area A3 |
  | colocated-corpus | L1 (see SECTION 06) |
  | local-first | L1 (see SECTION 06) |
  | component | L1 (see SECTION 07) |

### SECTION 05-THE-OPERATIONAL-AREAS

WRITE INFO: while levels L1..L5 fix the decision scope of every rule, the operational
areas fix the physical arena where the system operates — a second, orthogonal axis.
Everything in the system lives in exactly one arena.

WRITE INFO: the three operational areas are:
  | Area | Name | Office | May Contain | Example (real) |
  |------|------|--------|-------------|----------------|
  | A1 | Directives | governs | the immutable L1 principles + support (how-tos, definitions) | `akuri-oma-system/` |
  | A2 | Specifications | declares | the specifications: methodologies (general), technologies (usage), projects (per-project POINTERS) | `akuri-oma-specifications/` |
  | A3 | Execution | builds / is-the-truth | the real code, its L5 internal rules, the built reality, and its colocated `.akuri/` (project corpus + declarations) | `invesnetwork-monorepo/` |

WRITE INFO: A1 Directives is the governance layer: what must hold. It holds the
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
authored/verified there: A1 ends at the directives; A2 declares, it does not build;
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
A persistent mismatch is a model bug, fixed in A2. — MUST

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
| `directives` | A1 `akuri-oma-system/` | the governance root; normative corpus the engine consumes; governs the engine |
| `registry` | A2 `akuri-oma-specifications/` | the global cross-project index (WHERE everything lives) |
| `engine` | `akuri-adl/` · `akuri-pseudocode/` · `akuri-oma-mcp/` | executable; owns a language (adl, pseudocode) or the composition access point |
| `technology` · `documentation` · `design` · `methodologies` | `akuri-packs/<slug>/` | knowledge packs: DATA composed by the engine |
| `project` | `A3/<repo>/.akuri/` | per-project declarations (manifest, tech-stack, instances, rules) |

WRITE RULE: ONE MECHANISM — every component self-describes with a manifest and is
discovered by the single engine. Adding a component is adding a self-describing folder
or root; the engine needs no new code. — MUST

WRITE RULE: nature is NOT flattened — a `directives` component governs and is never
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
