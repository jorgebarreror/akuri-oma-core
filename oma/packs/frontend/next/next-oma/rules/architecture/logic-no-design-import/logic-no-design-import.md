---
file: logic-no-design-import.md
doc-type: RULE
level: L3
area: A2
position: 1
title: LOGIC_NO_DESIGN_IMPORT
summary: In Next.js, the logic layer (`<page>.data.ts` · `<page>.contract.ts` ·
  `<page>.mock.ts`) MUST NOT import the visual/design layer — logic and design are decoupled.
category: architecture
scope: Next.js pages and their logic layer; it does NOT govern the visual layer nor other technologies.
gate: deterministic/check-logic-no-design-import.py
actions: create, audit, fix
---

# RULE — logic-no-design-import (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: logic knows state, data and models, never design-system or UI modules. — MUST NOT

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOGIC_UI_DECOUPLING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_WAY_DEPENDENCY (view → logic, never back).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no logic file imports `shared/design`, `shared/ux` or a design/ux path. — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-logic-no-design-import.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
