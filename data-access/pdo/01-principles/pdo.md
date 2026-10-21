---
file: pdo.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: PDO_PRINCIPLES
summary: The PDO data-access principles — one connection provider, environment-driven
  configuration, prepared statements, exception mode, explicit transactions and no SQL
  in controllers or views.
category: 01-principles
scope: the PDO access layer in this pack
technology: pdo
---

# 01 Principles / PDO

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: PDO is the single boundary between the application and the database. It
must be configured once, used with bound parameters, and kept out of the HTTP and
presentation layers.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=pdo; the driver is selected by the DSN; PHP 8.2.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONNECTION_FROM_ENV; ARCH_PATTERN=PREPARED_STATEMENTS;
ARCH_PATTERN=TRANSACTION_PER_USE_CASE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXPLICIT_ERRORS; DESIGN_PATTERN=BOUND_PARAMETERS;
DESIGN_PATTERN=SINGLE_CONNECTION_PROVIDER.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-CONNECTION

WRITE INFO: the connection is built once from environment variables (`DB_HOST`,
`DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`) by a single provider. No credentials,
DSN or driver options are hardcoded.

### SECTION 02-QUERIES

WRITE INFO: every query uses a prepared statement with bound parameters. SQL literals
never interpolate variables. A variable that already holds a parameterized SQL string
is allowed, but it must be built from constants and placeholders.

### SECTION 03-ERRORS

WRITE INFO: `PDO::ATTR_ERRMODE` is `ERRMODE_EXCEPTION`. Failures are exceptions, not
silent `false` returns. The application catches them at the use-case boundary.

### SECTION 04-TRANSACTIONS

WRITE INFO: a use case that performs more than one write wraps them in a transaction
with `beginTransaction`, `commit` and `rollBack` in the failure path. The rollback is
not optional.

### SECTION 05-BOUNDARIES

WRITE INFO: controllers and views do not instantiate PDO or execute queries. The
service/repository layer owns the connection and the SQL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principles hold when `pdo-repository.ruleset.md` passes. The
portability ruleset measures the remaining dialect coupling.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
