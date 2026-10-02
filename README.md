---
file: README.md
doc-type: README
level: L1
area: A1
position: 8
title: AKURI_OMA_SYSTEM_INDEX
summary: Index of the lean base of the Akuri-OMA methodology — the two axes
  (authority levels L1..L5 + operational areas A1..A3), the repository structure,
  the idea in one paragraph, and the reading order.
---

# Akuri-OMA — The System

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this repository is the lean base of the Akuri-OMA methodology: generate
software from rules applied hierarchically by level. It is technology-neutral and
immutable at L1.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to locate a governing document; applied in
USE_MODE=AUDIT to test any artifact of a project against the base (rule 10 gathers
only the docs that govern the task).

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL (L1). No technology is owned at this level.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=TWO_AXES (5 authority levels + 3 operational areas).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=TOP_DOWN_PIPELINE; DESIGN_PATTERN=SUPPORT_VS_LEGACY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-TWO-AXES

WRITE INFO: Akuri-OMA works on two axes that always apply together:
  - 5 authority levels (L1..L5) — the conceptual axis: the decision scope of every
    rule (Principles → Project → Tech-stack → Instance → Internal-environment). Keeps
    ideas ordered.
  - 3 operational areas (A1..A3) — the physical axis: the arena where the system
    operates. Keeps the work focused. Defined in `01-principles/01-metamodel.md`
    SECTION 05.

WRITE INFO: the three operational areas are:
  | Area | Office | Is | Example |
  |------|--------|-----|---------|
  | A1 Methodology | governs | the system itself (this repo): principles + support corpus | `akuri-oma-system/` |
  | A2 Specifications | declares | the specifications: methodologies (general), technologies (usage), projects (instances) | `akuri-oma-specifications/` |
  | A3 Execution | builds / is-the-truth | one area per real codebase: the code + its L5 rules | `invesnetwork-monorepo/` |

WRITE RULE: chain and coherence — A1 governs → A2 declares → A3 builds/verifies. A2
MUST match A3's reality ("declared = built"); a mismatch is fixed by correcting A2 to
match A3, never by bending A3. — MUST

### SECTION 02-STRUCTURE

WRITE INFO: the repository structure is:
  ```
  akuri-oma-system/
  ├── 01-principles/     L1 — the immutable core (the 11 rules, metamodel, methodology, rules, features, overrides)
  ├── 02-how-to/         support — form-mechanisms to produce each artifact (template + deterministic + probabilistic)
  ├── 03-definitions/    support — the reduced lexicon
  ├── 04-directives/    L1 — the conceptual directives, one compact document per directive
  ├── 05-pseudocode/     support — consumes the pseudocode engine (akuri-pseudocode)
  ├── 06-adl/            support — consumes the design language (akuri-adl)
  ├── 07-cibersecurity/  L1 — reserved (cybersecurity concerns; empty placeholder)
  ├── 08-risk-management/ L1 — reserved (risk management; empty placeholder)
  └── 99-AGREEMENTS/     L1 — the closed decisions log of the structural proposal
  ```

WRITE INFO: support also carries the two language ENGINES A1 consumes:
`akuri-pseudocode` (the process language) and `akuri-adl` (the design language). A1
references them; it neither defines nor governs their grammars.

### SECTION 03-THE-IDEA

WRITE INFO: a project is born top-down: manifest → tech-stack → instances →
deployment → rules → features. Rules are the most important construct — the bricks
that determine, probabilistically and deterministically, how things are done
(probabilistic proposes, deterministic guarantees). Features are the mechanism that
describes what is built; every feature carries two documents (requirement + vertical
trace), all using the same functionalities.

### SECTION 04-READING-ORDER

WRITE INFO: reading order:
  1. `01-principles/00-akuri-oma-system.md` — the heart (11 unbreakable rules).
  2. `01-principles/01-metamodel.md` — the 5 levels and 3 operational areas (the two axes).
  3. The rest on demand (rule 10: gather only what governs the task).

### SECTION 05-SUPPORT-VS-LEGACY

WRITE INFO: support (`02-how-to/`, `03-definitions/`) lives here, evolves, and never
contradicts L1.

WRITE INFO: the prior (verbose) guides, the expanded glossary, and superseded
principles were moved to `../akuri-oma-system-legacy/` — preserved as reference, no
longer part of the system.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the base is consistent when the two axes are kept distinct, the chain
A1 → A2 → A3 holds, and support never contradicts L1.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when every document of the base resolves and no
support document contradicts L1; FAIL otherwise, naming the contradiction.
