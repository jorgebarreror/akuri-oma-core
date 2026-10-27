---
file: business-layer-structure.md
doc-type: RULE
level: L3
area: A2
position: 1
title: BUSINESS_LAYER_STRUCTURE
summary: In Next.js, the page logic lives in canonical files — `<page>.data.ts` (sole
  backend contact), `<page>.contract.ts` (seam), `<page>.mock.ts` (fake data); a present
  logic file must use the canonical suffix.
category: architecture
scope: Next.js pages and their data layer; it does NOT govern the design layer nor other technologies.
gate: deterministic/check-business-layer-structure.py
actions: create, audit, fix
---

# RULE — business-layer-structure (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every data-driven Next.js page declares a data layer. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOGIC_UI_DECOUPLING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SOLE_BACKEND_CONTACT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a logic file present in a page uses the canonical suffix
`<page>.data.ts` / `<page>.contract.ts` / `<page>.mock.ts` — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-business-layer-structure.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
