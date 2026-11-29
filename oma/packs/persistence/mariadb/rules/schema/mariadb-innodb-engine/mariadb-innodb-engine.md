---
file: mariadb-innodb-engine.md
doc-type: RULE
level: L3
area: A2
position: 4
title: MARIADB_INNODB_ENGINE
summary: Every table created by the schema or a migration uses the InnoDB engine, which
  provides transactions, row-level locking and foreign keys.
category: schema
scope: every CREATE TABLE in database/*.sql and migrations.
gate: deterministic/check-mariadb-innodb-engine.py
actions: create, audit, fix
---

# RULE — mariadb-innodb-engine (MariaDB)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the application relies on transactions and referential integrity. MyISAM
or another non-transactional engine silently drops both.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mariadb; ENGINE=InnoDB.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=TRANSACTIONAL_SCHEMA.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REFERENTIAL_INTEGRITY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every `CREATE TABLE` statement in the schema and its migrations MUST declare `ENGINE=InnoDB`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-mariadb-innodb-engine.py` splits the SQL files into statements and fails when a `CREATE TABLE` lacks `ENGINE=InnoDB`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
