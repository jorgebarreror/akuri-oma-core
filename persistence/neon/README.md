---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: TECH_NEON
summary: How we use Neon Lakebase Postgres (via Prisma) — its technology-scoped
  persistence rules and gates (schema, migrations, connection). Never mixed with
  another persistence technology.
---

# 02 Technologies / Neon


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: how we use Neon Lakebase Postgres as the operational relational database,
accessed from a NestJS backend through Prisma. Technology-scoped; never mixed with
another persistence technology (e.g. Firebase Data Connect).


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=neon.


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM (models in `schema.prisma`, `@map` to snake_case tables).


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES; DESIGN_PATTERN=ENV_DRIVEN_CONNECTION.


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.


## CHAPTER 3: STEPS


### SECTION 01-SPECS

WRITE INFO: the pack `neon` standardizes:
  - `rules/schema/` — model-has-id, snake-case-map
  - `rules/migration/` — prisma-migrations
  - `rules/connection/` — env-database-url


## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

WRITE INFO: each rule declares its deterministic gate; verification is never assumed.


### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
