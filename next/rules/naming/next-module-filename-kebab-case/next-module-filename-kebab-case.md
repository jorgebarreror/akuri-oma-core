---
file: next-module-filename-kebab-case.md
doc-type: RULE
level: L3
area: A2
position: 2
title: NEXT_MODULE_FILENAME_KEBAB_CASE
summary: In Next.js, a non-component module file (hook, util, service, types) is named in
  kebab-case. The same concern is stated by another rule in another technology; they
  never mix.
category: naming
scope: Next.js non-component modules (`.ts`/`.tsx`/`.js`/`.jsx` without JSX).
gate: deterministic/check-next-module-filename-kebab-case.py
actions: create, audit, fix
---

# RULE — next-module-filename-kebab-case (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Next.js, a non-component module file MUST be named in kebab-case. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONVENTIONAL_NAMING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=KEBAB_CASE_MODULES.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a non-component module (`.ts`/`.tsx`/`.js`/`.jsx` without JSX) has a kebab-case
basename (e.g. `use-orders.ts`, `format-date.ts`); reserved, `_`-private and dynamic files
are excluded. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-next-module-filename-kebab-case.py`;
`--action=audit` fails listing every non-component module file whose basename is not
kebab-case.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
