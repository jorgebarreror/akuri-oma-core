---
file: design-quality.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_DESIGN_QUALITY
summary: >-
  The named selection of gates any UI artifact must satisfy for design quality.
  It is NOT a procedure: it only declares which rules (gates) apply.
technology: design
applies-to: page
rules: [design-quality, design-standard]
---

# RULESET — design-quality

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates a UI artifact (page/component) must satisfy
for design quality, composed by reference and never mixing technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=design.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `design-quality` — no AI-slop / craft anti-patterns in UI artifacts.
  - `design-standard` — UI expressed in standard terms (canonical/--ds-* + DS utilities), never the raw Tailwind palette.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
