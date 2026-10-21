---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: PACK_PDO
summary: The Akuri-OMA PDO data-access pack — environment-driven connection, prepared
  statements, exception error mode, transaction pairing and portability rules for PHP
  Data Objects. PDO is an access layer, not an ORM.
---

# Pack — PDO

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this pack standardizes **PHP Data Objects (PDO)** as the data-access
layer. It owns the connection contract, prepared statements, exception error mode,
transaction pairing and the portability checks that make a future database migration
cheaper.

WRITE INFO: PDO is not an ORM. The database product (MariaDB, MySQL, PostgreSQL) is a
separate pack; the SQL dialect and schema rules belong there. This pack never assumes
a specific engine.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=pdo; DRIVER=pdo_mysql or pdo_pgsql (the project selects the
DSN); PHP 8.2.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONNECTION_FROM_ENV; ARCH_PATTERN=PREPARED_STATEMENTS;
ARCH_PATTERN=TRANSACTION_PER_USE_CASE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXPLICIT_ERRORS; DESIGN_PATTERN=BOUND_PARAMETERS;
DESIGN_PATTERN=SINGLE_CONNECTION_PROVIDER.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-RULES

WRITE INFO: baseline rules:
  - `pdo-connection-from-env`
  - `pdo-prepared-statements`
  - `pdo-error-mode-exception`
  - `pdo-transaction-pairing`

WRITE INFO: portability rules (optional, for a future engine migration):
  - `pdo-last-insert-id-helper`
  - `pdo-portable-sql`

### SECTION 02-RULESETS

WRITE INFO: select by reference:
  - `pdo-repository.ruleset.md` — baseline.
  - `pdo-portability.ruleset.md` — baseline + portability.

### SECTION 03-COMPOSITION

WRITE INFO: a MariaDB application selects `pdo-repository` plus the MariaDB product
ruleset (`mariadb-schema`) and the PHP/MVC rulesets. A PostgreSQL application selects
the same PDO ruleset plus the PostgreSQL product ruleset. Never mix product rules.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pack is valid when every rule resolves to a deterministic gate in
`barrel.yaml` and the gates run against a target repository with `--path`. The
baseline should pass on a healthy PDO codebase; the portability ruleset may fail while
dialect-specific SQL remains, and that failure is the migration-debt report.

### SECTION 02-CLOSING

WRITE INFO: PDO owns how the application talks to the database; the product pack owns
what the database is and which SQL dialect it accepts.
