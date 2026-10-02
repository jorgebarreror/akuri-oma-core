---
file: page-file-suffix.md
doc-type: RULE
level: L3
area: A2
position: 2
title: PAGE_FILE_SUFFIX
summary: In Flutter, a class named `*Page` lives in a `*_page.dart` file.
category: naming
scope: Flutter/Dart source files.
gate: deterministic/check-page-file-suffix.py
actions: create, audit, fix
---

# RULE — page-file-suffix (Flutter)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Flutter, a class named `*Page` MUST live in a `*_page.dart` file. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=flutter. This rule applies ONLY within Flutter/Dart.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ONE_THING_ONE_FILE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONVENTIONAL_SUFFIX.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every class whose name ends in `Page` is declared in a `*_page.dart` file. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-page-file-suffix.py`; `--action=audit`
fails on any file declaring a `*Page` class without the `_page.dart` suffix.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
