---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: TECH_MARIADB
summary: How we use MariaDB (via Prisma) — its technology-scoped persistence rules
  and gates (provider mapping, connection, charset, engine). Never mixed with
  another persistence technology.
---

# 02 Technologies / MariaDB


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: how we use MariaDB as the operational relational database, accessed from
a NestJS backend through Prisma. This pack owns the DATABASE PRODUCT ONLY: the ORM
technology (Prisma) lives in its own pack and the two compose by reference at the
ruleset. Technology-scoped; never mixed with another persistence technology.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mariadb.


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM (MariaDB maps to the Prisma `mysql` provider; models in `schema.prisma`).


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES; DESIGN_PATTERN=ENV_DRIVEN_CONNECTION; DESIGN_PATTERN=COMPOSE_BY_REFERENCE.


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.


## CHAPTER 3: STEPS


### SECTION 01-SPECS

WRITE INFO: the pack `mariadb` standardizes:
  - `rules/schema/` — mariadb-datasource-provider, mariadb-utf8mb4-charset
  - `rules/connection/` — mariadb-connection-url
  - `rules/engine/` — mariadb-version-pinned

WRITE INFO: the pack `mariadb` is composed BY REFERENCE with the `prisma` pack; it
never duplicates the ORM-generic rules (schema of record, identity, migrations, client).


## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

WRITE INFO: each rule declares its deterministic gate; verification is never assumed.


### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
