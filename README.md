---
file: README.md
doc-type: README
level: L2
area: A2
position: 0
title: AKURI_OMA_SPECIFICATIONS
summary: A2 Specifications — the declared guide of HOW to do things in each case
  and how to ensure that building, auditing or fixing satisfies the rules. Three
  sections (methodologies, technologies, projects), each organized by domain.
---

# Akuri-OMA Specifications

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A2 declares the SPECIFICATIONS: the guide of how to do things in each
case, and how to ensure that building, auditing or fixing satisfies the rules the
system defines. Every specification is a RULE or a RULESET with a deterministic gate,
never bare prose.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to know what applies; applied in USE_MODE=CONSTRUCT
to build within the specs, in USE_MODE=AUDIT to verify, and in USE_MODE=FIX to remediate.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL at the index level; each section owns its specifics.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=THREE_SECTIONS (01-methodologies / 02-technologies / 03-projects).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_RULESET (a project composes specifications by reference).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-THREE-SECTIONS

WRITE INFO: the three sections are:
  | Section | What it is | Scope |
  |---------|-----------|-------|
  | `01-methodologies` | general best-practice specifications, by domain | technology-AGNOSTIC |
  | `02-technologies` | how we use a specific technology | technology-scoped; never mixed |
  | `03-projects` | per-project instance specifications | per project + instance |

### SECTION 02-COMPOSITION

WRITE INFO: a project does NOT repeat configuration; it composes a RULESET by
reference: methodology rulesets (agnostic) + technology rulesets (specific) +
project local rules. The resolver turns that selection into the pseudocode that applies
the gates.

WRITE RULE: a specification is either a RULE (atomic + gate) or a RULESET (named
selection); it is never a mention without a gate. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the repository is consistent when every specification resolves to a
RULE/RULESET with a gate, and a project's specs are composed by reference.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when every specification is validatable; FAIL
otherwise, naming the specification.
