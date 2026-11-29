---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: TECH_MARIADB
summary: How Akuri-OMA standardizes MariaDB as a database PRODUCT — charset, InnoDB,
  snake_case identifiers, the Prisma provider mapping and a pinned engine version.
  Access is composed by reference with Prisma or PDO; this pack never owns the access
  technology.
---

# 02 Technologies / MariaDB

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this pack owns the MariaDB DATABASE PRODUCT: charset, storage engine,
identifier naming, the Prisma provider mapping (`mysql`), the connection contract and
a pinned engine version. The access technology is a separate pack:
  - `prisma` — ORM access (schema of record, client, migrations).
  - `pdo` — PHP Data Objects access (prepared statements, transactions, portability).

WRITE INFO: composition is BY REFERENCE. A NestJS/Prisma application selects the
Prisma ruleset plus `mariadb-repository`; a PHP/PDO application selects the PDO
ruleset plus `mariadb-schema`. Never copy access rules into this pack and never mix
access technologies in one ruleset.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mariadb; PRODUCT-VERSION=10.x (the exact patch is a deployment
fact); CHARSET=utf8mb4; ENGINE=InnoDB.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRODUCT_ONLY; ARCH_PATTERN=ACCESS_COMPOSED_BY_REFERENCE
(Prisma or PDO).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES; DESIGN_PATTERN=ENV_DRIVEN_CONNECTION;
DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-RULES

WRITE INFO: the pack standardizes:
  - `rules/schema/mariadb-utf8mb4-charset` — only utf8mb4, in connections, PHP and SQL.
  - `rules/schema/mariadb-innodb-engine` — every table is InnoDB.
  - `rules/schema/mariadb-snake-case` — lowercase snake_case identifiers.
  - `rules/schema/mariadb-datasource-provider` — Prisma provider mapping (`mysql`).
  - `rules/connection/mariadb-connection-url` — Prisma connection URL.
  - `rules/engine/mariadb-version-pinned` — pinned engine version.

### SECTION 02-RULESETS

WRITE INFO: select by reference:
  - `mariadb-schema.ruleset.md` — product/schema baseline (charset, InnoDB, naming).
  - `mariadb-repository.ruleset.md` — the legacy Prisma-access selection (provider,
    connection URL, charset, version).

### SECTION 03-COMPOSITION

WRITE INFO: a Prisma application: `mariadb-repository` + the `prisma` pack. A PDO
application: `mariadb-schema` + the `pdo` pack's `pdo-repository`. The product rules
never depend on the access layer.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: each rule declares its deterministic gate; verification is never assumed.
Run the selected ruleset's gates with `--path` against the target repository.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
