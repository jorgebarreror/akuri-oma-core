---
file: doc-integral-coverage.md
doc-type: RULE
level: L3
area: A2
position: 1
title: DOC_INTEGRAL_COVERAGE
summary: A transversal document MUST cover every layer — description (user story /
  use case / UX-UI), rules, persistence, backend, frontend logic, frontend visual
  (ADL sketch) and visual experiences — plus traceability, in section order.
category: documentation
scope: any transversal document of the functional documentation.
gate: ../../tools/check-transversal.py
actions: create, audit, fix
---

# RULE — doc-integral-coverage

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a transversal document MUST cover, in order, the sections
`01-DESCRIPCION` … `08-TRAZABILIDAD` (norms N03, N04, N08, N09). `01-DESCRIPCION`
MUST hold the triad user-story / use-case / ux-ui; `02-REGLAS` MUST hold stable
rule-ids; `03-PERSISTENCIA` and `04-BACKEND` MUST be concrete (models/routes in
frontmatter appear in the section); `06-FRONTEND-VISUAL` MUST declare a `sketch:`
that passes `adl check`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.
  - AUDIT: run `tools/check-transversal.py --path <doc>`; FAIL if any norm breaks.
  - FIX: run `--action=fix` after remediating, then re-audit.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML (frontmatter) · TECH=MARKDOWN (body) · TECH=PYTHON (gate) ·
TECH=ADL (visual sketch) · TECH=PSEUDO (rules mechanism).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=INTEGRAL_DOCUMENT; ARCH_PATTERN=DOC_AS_CONTRACT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMMAND (each section is a command with a stable id).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=NUMBERED_SECTIONS; VISUAL_PATTERN=ADL_SKETCH.

## CHAPTER 3: THE RULE

### SECTION 01-ENFORCEMENT

WRITE INFO: the gate runs the base norms N01…N10 plus the project's local rules over
a transversal document; any missing or misplaced section is a FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: run `tools/check-transversal.py --path <doc>`; the result is PASS or FAIL.

### SECTION 02-CLOSING

WRITE INFO: a local rules.yaml may require extra sections or fields; it never removes
the integral coverage of this rule.