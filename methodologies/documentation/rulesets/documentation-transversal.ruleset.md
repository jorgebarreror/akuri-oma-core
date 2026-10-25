---
file: documentation-transversal.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_DOCUMENTATION_TRANSVERSAL
summary: >-
  The named selection of gates a transversal document must satisfy to be valid.
  It is NOT a procedure: it only declares which rules (gates) apply.
technology: documentation
applies-to: transversal
rules: [doc-integral-coverage, doc-local-conformance]
---

# RULESET — documentation-transversal

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a transversal document must satisfy
to be valid functional documentation. Composed BY REFERENCE; the gates live in
`tools/` and consume the ADL and pseudocode engines without reimplementing them.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML (frontmatter) · TECH=MARKDOWN (body) · TECH=PYTHON (gates) ·
  TECH=ADL (visual sketch) · TECH=PSEUDO (rules/flow mechanism).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=INTEGRAL_DOCUMENT; ARCH_PATTERN=LOCAL_RULES_DRIVE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=STRATEGY (--action create|audit|fix).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=NUMBERED_SECTIONS;
  VISUAL_PATTERN=ADL_SKETCH.

## CHAPTER 3: THE RULESET

### SECTION 01-SELECTION

WRITE INFO: a transversal document satisfies this ruleset by passing
`doc-check-transversal` (which enforces doc-integral-coverage and
doc-local-conformance). The rules are composed BY REFERENCE; the gates live in
`tools/` and consume the ADL and pseudocode engines.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: run `python3 tools/check-transversal.py --path <doc>`; PASS means the
transversal satisfies this ruleset.

### SECTION 02-CLOSING

WRITE INFO: a RULESET is NOT a procedure; it only declares which rules apply.