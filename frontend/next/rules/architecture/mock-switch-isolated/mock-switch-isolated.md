---
file: mock-switch-isolated.md
doc-type: RULE
level: L3
area: A2
position: 1
title: MOCK_SWITCH_ISOLATED
summary: In Next.js, the fake⇄real data switch is owned ONLY by the data layer
  (`<page>.data.ts`); sections and the page never branch on it.
category: architecture
scope: Next.js pages and their data layer; it does NOT govern the design layer nor other technologies.
gate: deterministic/check-mock-switch-isolated.py
actions: create, audit, fix
---

# RULE — mock-switch-isolated (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the mock switch is isolated in the page data layer. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_SWITCH.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SOLE_BACKEND_CONTACT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the mock switch appears only in `*.data.ts`, which then has a sibling
`<page>.mock.ts` — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-mock-switch-isolated.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
