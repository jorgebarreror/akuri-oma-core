---
file: logic-no-design-import.md
doc-type: RULE
level: L3
area: A2
position: 2
title: LOGIC_NO_DESIGN_IMPORT
summary: The Angular page logic layer (business/) must not import the design/visual layer;
  logic and design are decoupled.
category: architecture
scope: Angular page logic layer (`business/**`).
gate: deterministic/check-logic-no-design-import.py
actions: create, audit, fix
---

# RULE — logic-no-design-import (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the page logic layer MUST NOT import the design/visual layer; logic and design are decoupled. — MUST NOT

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This rule applies ONLY within Angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOGIC_UI_DECOUPLING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no file under `business/` imports a design/UI module (`.../design/...`,
`@shared/design`, design-system). — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-logic-no-design-import.py`. `--action=audit`
fails on any `business/**/*.ts` whose imports reference the design layer.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
