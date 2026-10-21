---
file: pdo-prepared-statements.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PDO_PREPARED_STATEMENTS
summary: Every PDO query uses a prepared statement; SQL literals never interpolate variables.
category: query
scope: every PDO query/exec/prepare call under the repository.
gate: deterministic/check-pdo-prepared-statements.py
actions: create, audit, fix
---

# RULE — pdo-prepared-statements

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: interpolated SQL reintroduces injection and defeats the access layer.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=pdo; PHP 8.2; the database product is composed by reference.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PREPARED_STATEMENTS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=BOUND_PARAMETERS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no `query()`, `exec()` or `prepare()` argument may be a quoted SQL literal containing `$`, nor a literal concatenated with a variable. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-pdo-prepared-statements.py` inspects the first argument of every PDO call and fails on interpolation or literal-plus-variable concatenation; a variable holding a parameterized SQL string is allowed.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
