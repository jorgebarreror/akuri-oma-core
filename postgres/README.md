---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: TECH_POSTGRES
summary: How we use PostgreSQL, the operational relational database PRODUCT — its
  technology-scoped persistence rules and gates (datasource provider, connections,
  least-privilege role, pinned engine). Never mixed with an ORM technology; those
  are separate packs composed by reference.
---

# 02 Technologies / Postgres


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: how we use PostgreSQL as the operational relational database product,
accessed from a NestJS backend through an ORM. This pack owns the database PRODUCT
ONLY: the datasource provider, the connection URLs (pooled vs direct), the
least-privilege role and the pinned engine image. The ORM technology (prisma) is a
DIFFERENT pack and the two compose at the ruleset, never inside a pack.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=postgres.


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM (the ORM declares `provider = "postgresql"` and connects to this product).


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES; DESIGN_PATTERN=ENV_DRIVEN_CONNECTION; DESIGN_PATTERN=LEAST_PRIVILEGE.


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.


## CHAPTER 3: STEPS


### SECTION 01-SPECS

WRITE INFO: the pack `postgres` standardizes:
  - `rules/schema/` — postgres-datasource-provider
  - `rules/connection/` — postgres-connection-url
  - `rules/migration/` — postgres-direct-url-for-migrate
  - `rules/engine/` — postgres-version-pinned
  - `rules/security/` — postgres-least-privilege-role


## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

WRITE INFO: each rule declares its deterministic gate; verification is never assumed.


### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
