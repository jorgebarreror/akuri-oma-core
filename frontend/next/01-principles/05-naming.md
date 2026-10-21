---
file: 05-naming.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 6
title: PRINCIPLE_NAMING
summary: React/Next naming — component files PascalCase, module files kebab-case,
  reserved App Router files lowercase; feature folders, never type folders.
---

# 05 — Naming

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the naming standard so location is predictable without reading everything.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=FEATURE_FOLDERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NAME_STATES_WHAT_IT_IS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the rules:
  - a JSX component file is PascalCase (`Hero.tsx`);
  - a non-component module (hook, util, service, data) is kebab-case (`use-orders.ts`,
    `orders.data.ts`);
  - the App Router files are lowercase and reserved (`page.tsx`, `layout.tsx`, `route.ts`);
  - folders are named after the FEATURE, never after the file type.

WRITE RULE: within a page, the contract, the data layer and the orchestrator are named
after the page slug (`<page>.contract.ts`, `<page>.data.ts`, `<page>.tsx`). — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when the `next-naming` ruleset passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
