---
file: one-class-per-file.md
doc-type: RULE
level: L3
area: A2
position: 1
title: ONE_CLASS_PER_FILE
summary: In NestJS, each source file declares at most one class; DTO files may group several DTO classes.
category: structure
scope: NestJS source files.
gate: deterministic/check-one-class-per-file.py
actions: create, audit, fix
---

# RULE — one-class-per-file (NestJS)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in NestJS, each source `*.ts` file MUST declare at most one class. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nestjs. This rule applies ONLY within NestJS.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_RESPONSIBILITY_FILE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: at most one `class` declaration per source `*.ts` file. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-one-class-per-file.py`; `--action=audit`
fails on any file with more than one class.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the module.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
