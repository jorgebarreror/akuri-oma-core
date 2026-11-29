---
file: 00-akuri-oma-system.md
doc-type: PRINCIPLES
level: L1
area: A1
position: 1
title: AKURI_OMA_UNBREAKABLE_RULES
summary: The heart of the system. The eleven unbreakable rules that bind every
  level, file and instruction; nothing below contradicts them.
---

# Akuri-OMA — The Unbreakable Rules

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Akuri-OMA is a system of directives that generates software. It speaks a lean
language: small, precisely-defined words combined by rules applied hierarchically
by level. It governs client–server web applications and the vertical chain
`persistence → backend → frontend → back`.

WRITE INFO: It operates on two axes: the five authority levels (L1..L5, the
conceptual decision scope of a rule) and the three operational areas (A1 Directives
→ A2 Specifications → A3 Execution, the physical arena where the system works). The
levels keep ideas ordered; the areas keep the work focused. Both always apply. See
`01-metamodel.md` SECTION 05.

WRITE INFO: A2 may be **fragmented**: a project MAY keep its documentation and the
data of the Akuri-OMA tools colocated inside its own A3 repo under a `.akuri/`
folder (manifest, tech-stack, instance-pool, rules, rulesets, tools, docs). A2 then
declares only the POINTER (`repo-location` + `akuri-root`). Every external artifact
(the engine, the packs, the documentation gates) discovers the project's `.akuri/`
LOCAL-FIRST and adapts to it. See `01-metamodel.md` SECTION 06.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: This document is read in USE_MODE=INFORM, to know the binding rules, and
applied in USE_MODE=AUDIT, to test any artifact against them. It has no procedural
STEPS of its own: its STEPS chapter states the rules themselves.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL (L1). No technology is owned at this level.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE at L1. Architecture is a project concept (L2); see `01-metamodel.md`.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=MINIMAL_VOCABULARY (few words, wide meaning, adapted by arguments).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH (frontmatter is the only header);
VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-ELEVEN-RULES

WRITE RULE: 1. Generation. Akuri-OMA generates software from rules applied hierarchically by level. — MUST

WRITE RULE: 2. Naming = contract. Names have coherent, consistent meaning; a name states what its holder is. — MUST

WRITE RULE: 3. Unique, precise vocabulary. Every term has one unambiguous sense; the glossary fixes it. — MUST

WRITE RULE: 4. Small, domain-pure files. One topic per file; split when it grows. — MUST

WRITE RULE: 5. Technology vs methodology. Technology-native canonical files are whitelisted (never renamed, never reported as violations); our files follow the naming convention. — MUST

WRITE RULE: 6. Document always. We document code always. — MUST

WRITE RULE: 7. Everything in English. Code, comments, and docs in English; bilingual text only as `en: <text> | es: <text>` where explicitly needed. See the directive `04-directives/language.md`. — MUST

WRITE RULE: 8. Consistency by deterministic means. Consistency is only achieved with deterministic methods. — MUST

WRITE RULE: 9. Probabilistic proposes; deterministic guarantees — each at the concern's own gate. AI/templates propose; a deterministic gate guarantees. Every probabilistic result is submitted, before acceptance, to the gate that guarantees the concern it touches, so consistency is reached in fewer attempts. There are four guarantees, each with its own gate; they are distinct and not interchangeable (misplaced, unwired, and misbehaving each fail at their own gate):
  - Rules are obeyed by level: a rule binds only within its declared level (L1..L5); no level skips the rule it governs, and no lower level contradicts a higher one. Guaranteed by the level discipline of rule authoring, each rule living at the exact level it governs.
  - Architecture is guaranteed by deterministic structure-checkers: placement + structure, so location is predictable without reading everything.
  - Engineering is guaranteed by deterministic connection-checkers: wiring, so every placed element is connected to its declared dependencies and no reference dangles.
  - Tests are guaranteed by deterministic behavior-gates: predictable results for given inputs; the test suite is the gate. — MUST

WRITE RULE: 10. Instruction = hierarchical plan. Gather only the L1..L5 docs that govern the instruction; prune the rest; build the plan from that. — MUST

WRITE RULE: 11. A language between AI and programmer. A bidirectional protocol; both speak the same lexicon; rules specialize-when-selected to the context. — MUST

WRITE INFO: the language of rule 11 is realized by two engines A1 CONSUMES and never
governs: `akuri-pseudocode` owns the process language (the STEPS of every document) and
`akuri-adl` owns the design language (a page's structure and its renderer-agnostic Design
Plan). Both are normative outside A1; A1 only references them (`05-pseudocode/`, `06-adl/`).

### SECTION 02-DELIVERY-PARADIGM

WRITE RULE: the delivery paradigm is pair programming: the agent drives, the human navigates, and the unit is one user story specified just in time. — MUST

WRITE RULE: ambiguity is resolved by asking; an agent never fills a gap with unrequested elements. — MUST

WRITE INFO: the initial blueprint is the only thing planned ahead: the manifest (intent), the technology packs, the general guidelines, each feature's boundaries, and the **foundation** — one empty skeleton per declared technology plus an empty database. No feature code.

WRITE INFO: three paradigms, complementary, not competing: **spec-driven** for the general vision (the blueprint), **vertical slice** for each functionality (a thin cut through every layer the user can exercise), and **pair programming** for the human–machine interaction (the agent drives, the human navigates).

WRITE RULE: a feature's implementation MUST NOT be specified before its story is taken; the corpus grows one vertical slice at a time. — MUST

WRITE RULE: every element added after the foundation MUST be justified by the acceptance criteria of the story in hand; an element nobody asked for is a defect, not a provision. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: Every rule above is MUST. Everything below refines these rules; nothing contradicts them.

WRITE INFO: A lower-vs-higher contradiction is a model bug, not a code bug.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when no rule above is contradicted; FAIL when any lower level contradicts a higher one, naming the contradicting rule.
