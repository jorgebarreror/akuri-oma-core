---
file: state-contract-required.md
doc-type: RULE
level: L3
area: A2
position: 1
title: STATE_CONTRACT_REQUIRED
summary: In Next.js, a page that has a state hook (`use-<page>.ts`) MUST expose it through
  a typed contract (`<page>.contract.ts`) so the UI depends on a seam, not the implementation.
category: architecture
scope: Next.js pages and their state seam; it does NOT govern the data layer nor other technologies.
gate: deterministic/check-state-contract-required.py
actions: create, audit, fix
---

# RULE — state-contract-required (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every page declares its state contract. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOGIC_UI_DECOUPLING (seam by contract).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONTRACT_FIRST.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a `use-<page>.ts` state hook has a sibling `<page>.contract.ts` — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-state-contract-required.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
