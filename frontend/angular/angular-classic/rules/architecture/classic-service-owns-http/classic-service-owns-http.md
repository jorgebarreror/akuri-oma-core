---
file: classic-service-owns-http.md
doc-type: RULE
level: L3
area: A2
position: 1
title: CLASSIC_SERVICE_OWNS_HTTP
summary: >-
  In classic Angular, HTTP lives in services: a component must not import or use
  HttpClient. The service is the seam between the component and the backend.
category: architecture
scope: Classic Angular components.
gate: deterministic/check-classic-service-owns-http.py
actions: create, audit, fix
---

# RULE — classic-service-owns-http

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a `*.component.ts` MUST NOT reference `HttpClient` or
`provideHttpClient`; HTTP belongs to a `*.service.ts` — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular; variant=classic.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SERVICE_OWNS_HTTP.

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-classic-service-owns-http.py` reads the path and
returns PASS/FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
