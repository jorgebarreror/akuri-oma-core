---
file: pdo-last-insert-id-helper.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PDO_LAST_INSERT_ID_HELPER
summary: lastInsertId is centralized in one helper so a future driver can use RETURNING instead.
category: portability
scope: PHP files that call lastInsertId.
gate: deterministic/check-pdo-last-insert-id-helper.py
actions: create, audit, fix
---

# RULE — pdo-last-insert-id-helper

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: driver-specific insert-id behavior is one of the first blockers of a database migration.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=pdo; PHP 8.2; the database product is composed by reference.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PORTABLE_INSERT_ID.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_HELPER.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every `lastInsertId()` call MUST live in the configured helper (`src/Core/Database.php` by default). — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-pdo-last-insert-id-helper.py` reports `lastInsertId()` calls outside the helper. This is a portability rule, not a baseline rule.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
