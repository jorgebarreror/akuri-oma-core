---
file: next-naming.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_NEXT_NAMING
summary: >-
  The named selection of gates the naming of files and folders must satisfy in a
  Next.js repo. It is NOT a procedure: it only declares which rules (gates) apply.
technology: next
applies-to: repo
rules: [next-component-filename-pascal-case, next-module-filename-kebab-case, folder-feature-not-type]
---

# RULESET — next-naming

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that the naming of a Next.js artifact must
satisfy to be valid. It is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next; APPLIES-TO=repo.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `next-component-filename-pascal-case` — a JSX component file is PascalCase.
  - `next-module-filename-kebab-case` — a non-component module is kebab-case.
  - `folder-feature-not-type` — folders are named after the feature, not the file type.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `next`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
