---
file: mysql-utf8mb4-charset.md
doc-type: RULE
level: L3
area: A2
position: 3
title: MYSQL_UTF8MB4_CHARSET
summary: MySQL connections and configuration use the `utf8mb4` charset; the legacy
  `utf8`/`utf8mb3`/`latin1` charsets never appear.
category: schema
scope: Connection URLs and configuration (`my.cnf`, compose files, `.env` schema).
gate: deterministic/check-mysql-utf8mb4-charset.py
actions: create, audit, fix
---

# RULE — mysql-utf8mb4-charset (MySQL)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every MySQL connection and configuration MUST use the `utf8mb4` charset;
the legacy `utf8`, `utf8mb3` and `latin1` charsets MUST NOT appear. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mysql. Applies to connection URLs and configuration files.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=UNICODE_SAFE_STORAGE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no `latin1`, no `utf8mb3` and no `charset=utf8` (without `mb4`) appears in
a connection URL or a config file; MySQL is configured as `utf8mb4`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-mysql-utf8mb4-charset.py`;
`--action=audit` fails when `latin1`, `utf8mb3` or a legacy `charset=utf8` appears in a
connection URL or config file.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
