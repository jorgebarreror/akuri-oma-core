---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: TECH_PRISMA
summary: How we use Prisma ORM (provider-agnostic) — its technology-scoped rules and
  gates for the schema of record, client generation and migration mechanics. Never
  mixed with a database PRODUCT; those are separate packs composed by reference.
---

# 02 Technologies / Prisma


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: how we use Prisma ORM as the data-access layer over a relational
database. This pack owns the ORM technology ONLY: the schema of record
(`prisma/schema.prisma`), the generated client and the migration mechanics. The
database PRODUCT (postgres, mysql, mariadb, neon, supabase) is a DIFFERENT
technology and lives in its own pack; the two compose at the ruleset, never inside
a pack.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma. Provider-agnostic: this pack never names a database
product. The product pack declares which Prisma `provider` it maps to
(postgres/mysql) and the connection specifics.


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM (models in `schema.prisma`); ARCH_PATTERN=SCHEMA_OF_RECORD (the generated client is the only DB access path).


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES; DESIGN_PATTERN=MIGRATION_HISTORY; DESIGN_PATTERN=CLIENT_GENERATED_AT_BUILD.


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.


## CHAPTER 3: STEPS


### SECTION 01-SPECS

WRITE INFO: the pack `prisma` standardizes:
  - `rules/schema/` — single-schema-of-record, model-has-id, snake-case-map
  - `rules/connection/` — datasource-url-from-env
  - `rules/client/` — generator-pinned-output, client-generated-at-build, client-binary-shipped
  - `rules/migration/` — migrations-exist, migration-naming, no-db-push-in-deploy
  - `rules/connection/` — pgbouncer-transaction-pooler
  - `rules/runtime/` — bounded-queries

WRITE INFO: the pack `prisma` also ships a troubleshooting mechanism
(`02-mechanisms/troubleshooting/prisma-troubleshooting`) that maps each common
failure (prepared statements, timeouts, drift, query response size, edge engine) to
its cause, its remedy and the detector above.

WRITE INFO: the pack `prisma` composes with exactly one database-product pack at the
ruleset level. A repository ruleset selects the ORM gates here and the product gates
from the product pack; it never selects two product packs at once.


## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

WRITE INFO: each rule declares its deterministic gate; verification is never assumed.


### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
