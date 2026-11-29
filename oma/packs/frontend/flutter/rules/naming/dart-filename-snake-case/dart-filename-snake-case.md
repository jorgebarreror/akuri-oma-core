---
file: dart-filename-snake-case.md
doc-type: RULE
level: L3
area: A2
position: 1
title: DART_FILENAME_SNAKE_CASE
summary: In Flutter, every Dart source file basename is snake_case. The same concern is
  stated by another rule in another technology; they never mix.
category: naming
scope: Flutter/Dart source files.
gate: deterministic/check-dart-filename-snake-case.py
actions: create, audit, fix
---

# RULE — dart-filename-snake-case (Flutter)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Flutter, every Dart source file basename MUST be snake_case. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=flutter. This rule applies ONLY within Flutter/Dart.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONVENTIONAL_NAMING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SNAKE_CASE_FILES.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every `*.dart` basename is `lower_snake_case` (before the first `.`). — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-dart-filename-snake-case.py`;
`--action=audit` fails listing every `*.dart` file whose basename is not snake_case.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
