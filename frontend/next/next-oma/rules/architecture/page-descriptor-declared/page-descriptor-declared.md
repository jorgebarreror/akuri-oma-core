---
file: page-descriptor-declared.md
doc-type: RULE
level: L3
area: A2
position: 1
title: PAGE_DESCRIPTOR_DECLARED
summary: In Next.js, every page declares its descriptor — a colocated `<page>.contract.ts`
  or the `@akuri-page` marker — so the shape is declared, never inferred.
category: architecture
scope: Next.js pages; it does NOT govern the built page anatomy (see next-page) nor other technologies.
gate: deterministic/check-page-descriptor-declared.py
actions: create, audit, fix
---

# RULE — page-descriptor-declared (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every Next.js page declares its descriptor before/with the build. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_PAGE_DESCRIPTOR.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a page declares a colocated `<page>.contract.ts` or carries the
`@akuri-page` marker — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-page-descriptor-declared.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
