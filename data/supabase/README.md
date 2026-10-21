---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: TECH_SUPABASE
summary: How we use the Supabase PRODUCT (hosted Postgres) — its technology-scoped
  rules and gates for the datasource provider, the direct/session connection used by
  migrations, Row Level Security kept in SQL, and the service_role key. Composed BY
  REFERENCE with the `prisma` ORM pack; never mixes technologies.
---

# 02 Technologies / Supabase


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: how we use Supabase as the hosted Postgres PRODUCT behind a Prisma ORM
data-access layer. This pack owns the PRODUCT-specific constraints ONLY: the Prisma
datasource provider, the direct/session connection required by migrations, Row Level
Security expressed in SQL under `supabase/migrations/`, and the `service_role` key.
The ORM is a DIFFERENT technology and lives in the `prisma` pack; the two compose at
the ruleset, never inside a pack.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=supabase. Composes BY REFERENCE with the ORM pack `prisma`; it
never restates an ORM-generic rule.


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=HOSTED_POSTGRES (Supabase as the managed Postgres database);
ARCH_PATTERN=PRISMA_ORM (models in `schema.prisma`).


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES; DESIGN_PATTERN=COMPOSE_BY_REFERENCE.


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.


## CHAPTER 3: STEPS


### SECTION 01-SPECS

WRITE INFO: the pack `supabase` standardizes:
  - `rules/schema/` — supabase-datasource-provider
  - `rules/migration/` — supabase-direct-connection-for-migrate
  - `rules/security/` — supabase-rls-managed-outside-prisma, supabase-env-keys

WRITE INFO: the pack `supabase` composes with the `prisma` ORM pack at the ruleset
level; a repository ruleset selects the ORM gates there and the PRODUCT gates here,
and it never selects two product packs at once.


## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

WRITE INFO: each rule declares its deterministic gate; verification is never assumed.


### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
