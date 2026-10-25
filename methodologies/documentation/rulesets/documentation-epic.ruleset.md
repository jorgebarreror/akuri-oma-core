---
file: documentation-epic.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_DOCUMENTATION_EPIC
summary: >-
  The named selection of gates an epic must satisfy to be valid (index + every
  transversal). It is NOT a procedure: it only declares which rules (gates) apply.
technology: documentation
applies-to: epic
rules: [doc-epic-membership, doc-integral-coverage, doc-local-conformance]
---

# RULESET — documentation-epic

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that an epic (its index and every transversal)
must satisfy to be valid. The epic gate composes the transversal gate per listed
transversal, plus the local conformance over the whole corpus.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML · TECH=MARKDOWN · TECH=PYTHON · TECH=ADL · TECH=PSEUDO.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=EPIC_TRANSVERSAL; ARCH_PATTERN=LOCAL_RULES_DRIVE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (doc-types.json resolves checkers).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE RULESET

### SECTION 01-SELECTION

WRITE INFO: an epic satisfies this ruleset by passing `doc-check-epic` (which enforces
doc-epic-membership, the transversal gate per listed document, and doc-local-conformance
over the whole corpus).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: run `python3 tools/check-epic.py --root <corpus> --epic <slug>`; PASS
means the epic satisfies this ruleset.

### SECTION 02-CLOSING

WRITE INFO: a RULESET is NOT a procedure; it only declares which rules apply.