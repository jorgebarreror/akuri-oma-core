---
file: doc-epic-membership.md
doc-type: RULE
level: L3
area: A2
position: 1
title: DOC_EPIC_MEMBERSHIP
summary: Every transversal belongs to exactly one epic; the epic index lists its
  transversals and every listed transversal must pass its gate.
category: documentation
scope: an epic (index + its transversal documents).
gate: ../../tools/check-epic.py
actions: create, audit, fix
---

# RULE — doc-epic-membership

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: documentation is organized in epics (e.g. `gestion-autenticacion`); a
transversal (e.g. `login`) belongs to exactly one epic. The epic's `README.md`
(doc-type EPIC) declares `transversals`; each listed transversal MUST exist and MUST
pass `doc-check-transversal` (norm N02). — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.
  - AUDIT: run `tools/check-epic.py --root <corpus> --epic <slug>`.
  - FIX: run `--action=fix` after remediating, then re-audit.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML (epic index frontmatter) · TECH=MARKDOWN · TECH=PYTHON (gate).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=EPIC_TRANSVERSAL.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (the epic index declares its transversals).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: THE RULE

### SECTION 01-ENFORCEMENT

WRITE INFO: the epic gate requires the index (doc-type EPIC) with its `transversals`
list, and runs the transversal gate over every listed document.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a transversal not listed in its epic index is not part of the epic and
FAILs; a listed but missing/invalid transversal FAILs.

### SECTION 02-CLOSING

WRITE INFO: documentation is organized in epics; there is no orphan transversal.