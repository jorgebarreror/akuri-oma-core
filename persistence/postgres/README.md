---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: TECH_POSTGRES
summary: How Akuri-OMA standardizes PostgreSQL as a database PRODUCT — UTF8, identity
  keys, jsonb payloads, snake_case identifiers, least-privilege role and a pinned
  engine. Access is composed by reference with PDO or Prisma; the product never
  duplicates access rules.
---

# 02 Technologies / Postgres

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this pack owns the PostgreSQL DATABASE PRODUCT: encoding, key strategy,
payload types, identifier naming, least-privilege role, connection hygiene and engine
pinning. The access technology is a separate pack:
  - `pdo` — PHP Data Objects (prepared statements, transactions, portability).
  - `prisma` — ORM access (datasource provider, pooled/direct URLs, migrations).

WRITE INFO: composition is BY REFERENCE. A PHP/PDO application selects
`postgres-schema` + `pdo-portability`; an ORM application selects
`postgres-repository` + the `prisma` pack. Never copy access rules into this pack and
never mix access technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=postgres; VERSION=16; ENCODING=UTF8; EXTENSION=citext.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRODUCT_ONLY; ARCH_PATTERN=ACCESS_COMPOSED_BY_REFERENCE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES; DESIGN_PATTERN=ENV_DRIVEN_CONNECTION;
DESIGN_PATTERN=LEAST_PRIVILEGE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-SPECS

WRITE INFO: the pack standardizes:
  - `rules/schema/postgres-utf8` — UTF8 at schema and connection.
  - `rules/schema/postgres-identity` — identity keys, no legacy key syntax.
  - `rules/schema/postgres-jsonb` — jsonb payloads.
  - `rules/schema/postgres-snake-case` — lowercase identifiers.
  - `rules/schema/postgres-datasource-provider` — ORM provider mapping.
  - `rules/connection/postgres-connection-url` — ORM connection URL.
  - `rules/migration/postgres-direct-url-for-migrate` — direct migration URL.
  - `rules/engine/postgres-version-pinned` — pinned engine image.
  - `rules/security/postgres-least-privilege-role` — least-privilege role.

### SECTION 02-RULESETS

WRITE INFO: select by reference:
  - `postgres-schema.ruleset.md` — product/schema baseline (UTF8, identity, jsonb,
    snake_case).
  - `postgres-repository.ruleset.md` — ORM-access selection (provider, URLs, engine,
    least privilege).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: each rule declares its deterministic gate; verification is never assumed.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
