---
file: component-filename-kebab-case.md
doc-type: RULE
level: L3
area: A2
position: 1
title: COMPONENT_FILENAME_KEBAB_CASE
summary: In Angular, every component or shared *.ts file basename is kebab-case.
  The same concern is stated by another rule in another technology; they never mix.
category: naming
scope: Angular components and shared *.ts files.
gate: deterministic/check-component-filename-kebab-case.py
actions: create, audit, fix
---

# RULE — component-filename-kebab-case (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Angular, every `*.ts` file basename MUST be `kebab-case`
(e.g. `orders-list.component.ts`). — MUST

WRITE INFO: this is an atomic rule for a single thing. Another technology states its
own filename rule; the two never mix.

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

WRITE RULE: an Angular file basename MUST be `kebab-case` before its first
extension. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-component-filename-kebab-case.py`. It does
ONE thing in three flavors: `--action=create` names files kebab-case, `--action=audit`
fails on any non-kebab basename, `--action=fix` renames offending files.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
