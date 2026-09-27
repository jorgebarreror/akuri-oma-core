---
file: README.md
doc-type: README
level: L1
area: A1
position: 6
title: AKURI_OMA_PRINCIPLES_INDEX
summary: Index of the immutable core (L1): the six documents of 01-principles, their
  reading order, and the support corpus that refines them.
---

# Akuri-OMA Principles — The Immutable Core (L1)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this folder is the immutable core of the methodology, tier
tech-neutral (L1), technology-agnostic. Nothing project-specific lives here. It
binds every level, file, and instruction.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to locate the governing document for a task
(rule 10). The core is not constructed or fixed here; it is applied in
USE_MODE=AUDIT.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL (L1). No technology is owned at this level.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=IMMUTABLE_CORE (a small set of authoritative documents).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_TOPIC_PER_FILE; DESIGN_PATTERN=READ_ON_DEMAND.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-SIX-DOCUMENTS

WRITE INFO: the six documents of the core are:
  | Doc | Purpose |
  |-----|---------|
  | `00-akuri-oma-system.md` | The 11 unbreakable rules (the heart) |
  | `01-metamodel.md` | The 5 levels of authority + core concepts + rules A–E |
  | `02-methodology.md` | The authoring pipeline (manifest → stack → instances → deployment → rules → features) + the task process |
  | `03-rules.md` | The bricks: how things are done (probabilistic proposes, deterministic guarantees) |
  | `04-features.md` | The mechanism to describe features + functionalities (the two-document style) |
  | `05-overrides.md` | The scoped, audited escape hatch |

### SECTION 02-READING-ORDER

WRITE INFO: reading order:
  1. Heart (`00`) — the axiom; nothing contradicts these eleven.
  2. Metamodel (`01`) — the levels and the concepts.
  3. The rest on demand — a task gathers only the docs that govern it (rule 10).

### SECTION 03-SUPPORT

WRITE INFO: support (separate, evolving — NOT L1):
  - `../02-how-to/` — form-templates: how to produce each artifact, as fillable
    templates with deterministic checkers and probabilistic proposers.
  - `../03-definitions/` — the reduced lexicon: single source of truth for the
    language of the system.

WRITE INFO: lower levels (per project, in the project's `.akuri/`) refine — never
contradict — this base.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the index is consistent when every core document listed exists, carries
its frontmatter, and no lower level contradicts the core.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when the six documents resolve and the support
corpus is declared; FAIL otherwise, naming the missing document.
