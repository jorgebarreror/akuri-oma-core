---
file: component-file-suffix.md
doc-type: RULE
level: L3
area: A2
position: 1
title: COMPONENT_FILE_SUFFIX
summary: >-
  In Angular, a file that declares a component (@Component) carries its
  TYPE suffix in the name: .component.ts / .container.ts (DS) or the OMA role suffix
  .page.ts | .layout.ts | .section.ts | .integrator.ts.
category: naming
scope: Design-system components (`ds-*`) AND OMA role files (page | layout | section | integrator).
gate: deterministic/check-component-file-suffix.py
actions: create, audit, fix
---

# RULE — component-file-suffix (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a file that declares an Angular component (`@Component(`) MUST carry its
TYPE suffix in the name — `.component.ts` / `.container.ts` (design-system), or one of the
OMA role suffixes `.page.ts` | `.layout.ts` | `.section.ts` | `.integrator.ts`. The TYPE is
part of the name; it is never dropped. — MUST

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

WRITE RULE: `@Component(` only in a file whose name ends with `.component.ts`, `.container.ts`, `.page.ts`, `.layout.ts`, `.section.ts` or `.integrator.ts` — the TYPE stays in the name. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-component-file-suffix.py`; `--action=audit`
fails on any `@Component` file whose name lacks a type suffix (the DS `.component | .container`
and the OMA roles `.page | .layout | .section | .integrator`). The Angular root bootstrap
`app.ts` (Angular 20+ CLI) is an explicit exception.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
