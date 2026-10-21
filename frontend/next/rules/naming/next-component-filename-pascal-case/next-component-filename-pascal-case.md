---
file: next-component-filename-pascal-case.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NEXT_COMPONENT_FILENAME_PASCAL_CASE
summary: In Next.js/React, a JSX component file is named in PascalCase (the React
  standard). The same concern is stated by another rule in another technology; they
  never mix.
category: naming
scope: Next.js/React component files (`.tsx`/`.jsx` containing JSX).
gate: deterministic/check-next-component-filename-pascal-case.py
actions: create, audit, fix
---

# RULE — next-component-filename-pascal-case (Next.js/React)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Next.js/React, a JSX component file MUST be named in PascalCase. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next (React). This rule applies ONLY within Next.js/React.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONVENTIONAL_NAMING (React standard).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=PASCAL_CASE_COMPONENTS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a `.tsx`/`.jsx` file that contains JSX has a PascalCase basename
(e.g. `OrderCard.tsx`); Next.js reserved names are excluded. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-next-component-filename-pascal-case.py`;
`--action=audit` fails listing every JSX component file whose basename is not PascalCase.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
