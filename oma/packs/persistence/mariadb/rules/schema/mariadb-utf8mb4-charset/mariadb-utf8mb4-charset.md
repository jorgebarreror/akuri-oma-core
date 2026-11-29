---
file: mariadb-utf8mb4-charset.md
doc-type: RULE
level: L3
area: A2
position: 3
title: MARIADB_UTF8MB4_CHARSET
summary: MariaDB MUST use the `utf8mb4` charset; the legacy `utf8`, `utf8mb3` and
  `latin1` charsets MUST NOT appear in connection URLs, PHP connection files,
  configuration or SQL schema.
category: schema
scope: Connection URLs, PHP connection files, configuration and SQL schema in the repository.
gate: deterministic/check-mariadb-utf8mb4-charset.py
actions: create, audit, fix
---

# RULE — mariadb-utf8mb4-charset (MariaDB)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a MariaDB connection, configuration or SQL schema MUST use the `utf8mb4` charset; the legacy `utf8`, `utf8mb3` and `latin1` charsets MUST NEVER appear. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mariadb. This rule applies to MariaDB connection URLs and charset configuration.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CHARSET_AT_CONNECTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=FULL_UNICODE_BY_DEFAULT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no connection URL or config declares the legacy charsets `latin1`, `utf8mb3` or the bare `utf8`; `utf8mb4` is the only ASCII-compatible charset allowed. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-mariadb-utf8mb4-charset.py`; `--action=audit` fails when `latin1`, `utf8mb3` or `charset=utf8` (without the `mb4` suffix) appears, and passes when none is found.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
