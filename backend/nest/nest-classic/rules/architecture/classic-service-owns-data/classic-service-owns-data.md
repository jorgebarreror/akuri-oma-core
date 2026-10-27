---
file: classic-service-owns-data.md
doc-type: RULE
level: L3
area: A2
position: 1
title: CLASSIC_SERVICE_OWNS_DATA
summary: >-
  Controllers do not touch Prisma; data access and business logic live in services.
category: architecture
scope: Classic NestJS APIs.
gate: deterministic/check-classic-service-owns-data.py
actions: create, audit, fix
---

# RULE — classic-service-owns-data

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a `*.controller.ts` MUST NOT import `@prisma/client` or `PrismaService`, nor run raw SQL — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nest; variant=classic.

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-classic-service-owns-data.py` reads the path and returns PASS/FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
