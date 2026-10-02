---
file: mock-switch-isolated.md
doc-type: RULE
level: L3
area: A2
position: 5
title: MOCK_SWITCH_ISOLATED
summary: In Angular, the fake-data switch (real vs mock) is owned only by the data layer
  and offers the same typed contract for both adapters.
category: architecture
scope: Angular page logic layer (`business/data`) and its consumers.
gate: deterministic/check-mock-switch-isolated.py
actions: create, audit, fix
---

# RULE — mock-switch-isolated (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the fake-data switch MUST be owned only by the data layer, which offers the same typed contract for real and mock. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This rule applies ONLY within Angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SWAPPABLE_ADAPTER (one port, two data adapters).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the mock switch (`isMock`/`isMockData`/`useMock`) appears ONLY in
`business/data/*.data.service.ts`, and when used it has a sibling
`business/data/<page>.mock.data.ts` with the same type as the real data. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-mock-switch-isolated.py`. `--action=audit`
fails when the switch appears in state/sections/integrators/page, or when a data service
uses it without its `*.mock.data.ts`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
