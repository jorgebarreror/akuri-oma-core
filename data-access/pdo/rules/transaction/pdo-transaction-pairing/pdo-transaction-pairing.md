---
file: pdo-transaction-pairing.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PDO_TRANSACTION_PAIRING
summary: Every use case that begins a transaction also commits and rolls back.
category: transaction
scope: PHP files that call beginTransaction.
gate: deterministic/check-pdo-transaction-pairing.py
actions: create, audit, fix
---

# RULE — pdo-transaction-pairing

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: an unpaired transaction leaves locks and partial writes behind on failure.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=pdo; PHP 8.2; the database product is composed by reference.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=TRANSACTION_PER_USE_CASE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXPLICIT_ROLLBACK.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a file that calls `beginTransaction` MUST also call `commit` and `rollBack`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-pdo-transaction-pairing.py` scans transactional files and reports missing `commit` or `rollBack`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
