---
file: component-file-suffix.md
doc-type: RULE
level: L3
area: A2
position: 1
title: COMPONENT_FILE_SUFFIX
summary: In Angular, a file that declares a component (@Component) is named
  *.component.ts.
category: naming
scope: Angular files declaring a component.
gate: deterministic/check-component-file-suffix.py
actions: create, audit, fix
---

# RULE — component-file-suffix (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a file that declares an Angular component (`@Component(`) MUST be named
`*.component.ts`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This rule applies ONLY within Angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: `@Component(` only in a `*.component.ts` file. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-component-file-suffix.py`; `--action=audit`
fails on any `@Component` file not ending with `.component.ts`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
