---
file: backlog-entrega.md
doc-type: BACKLOG
level: L3
area: A3
position: 1
title: BACKLOG_ENTREGA
summary: Cross-cutting delivery work that does not belong to a single domain.
project: fixtures
idioma: en
---

# Backlog — Delivery

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: seed, deep tests, cutover and observability.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: ROLES

| Rol | Necesidad |
|---|---|
| Delivery team | A reproducible cut. |

## CHAPTER 3: HISTORIAS

### SECTION 01-DELIVERY

#### US-ENT-01 · Formalise the seed
**Prioridad:** P0 · **Estado:** Pendiente
**Como** delivery team **quiero** a reproducible seed **para** boot the environment.
- Criterios: idempotent script; demo data documented.
- Brecha: the seed exists partially.
- Evidencia: `api/prisma/seed.ts`.

## CHAPTER 4: FUERA DE ALCANCE

WRITE INFO: none.

## CHAPTER 5: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: every Hecho keeps evidence.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
