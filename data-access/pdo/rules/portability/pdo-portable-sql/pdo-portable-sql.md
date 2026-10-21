---
file: pdo-portable-sql.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PDO_PORTABLE_SQL
summary: Application and schema SQL avoid MySQL-only constructs so a PostgreSQL migration remains feasible.
category: portability
scope: PHP and SQL files under src/ and database/.
gate: deterministic/check-pdo-portable-sql.py
actions: create, audit, fix
---

# RULE — pdo-portable-sql

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: dialect-specific functions and upserts are the main cost of a future migration.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=pdo; PHP 8.2; the database product is composed by reference.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PORTABLE_SQL.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=STANDARD_SQL_FIRST.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: SQL MUST NOT use `ON DUPLICATE KEY`, `ORDER BY RAND()`, `DATE_FORMAT()` or `IF()`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-pdo-portable-sql.py` scans PHP and SQL files and reports every MySQL-only construct. This is a portability rule; failures are migration debt, not a baseline blocker.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
