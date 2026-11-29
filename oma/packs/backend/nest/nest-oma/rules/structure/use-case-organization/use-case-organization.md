---
file: use-case-organization.md
doc-type: RULE
level: L3
area: A2
position: 1
title: USE_CASE_ORGANIZATION
summary: In NestJS, every use case lives under application/use-cases/core/ | lifecycle/ | operation/; a loose use case in the use-cases root is a violation.
category: structure
scope: NestJS application/use-cases roots (paths containing application/use-cases/).
gate: deterministic/check-use-case-organization.py
actions: create, audit, fix
basis: backend/nest/nest-oma/module/module.md
---

# RULE — use-case-organization (NestJS)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in NestJS, every `*.use-case.ts` MUST live under `application/use-cases/core/`,
`application/use-cases/lifecycle/` or `application/use-cases/operation/`. A use case placed
directly in the `application/use-cases/` root is a violation. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

WRITE INFO: the three canonical groups carry different meanings. `core/` holds only the CRUD
verbs of one entity. `lifecycle/` holds its state changes. `operation/` holds everything else,
one folder per case or subdomain.

WRITE INFO: a legacy folder named after a subdomain is not a fourth option; it is renamed to
`operation/`.

WRITE EXAMPLE: `application/use-cases/operation/distribution/create-distribution.use-case.ts`
is valid; `application/use-cases/create-distribution.use-case.ts` is not.

## CHAPTER 3: GATE

WRITE INFO: the gate lists every use case that sits loose in a use-cases root and fails while
any remains.

INVOKE --tool=check-use-case-organization --path=<moduleRoot>/application/use-cases/
IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE
