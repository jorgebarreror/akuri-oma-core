---
file: no-direct-browser-apis.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NO_DIRECT_BROWSER_APIS
summary: Durable/browser APIs (localStorage, sessionStorage, navigator.onLine) are used ONLY
  through their ports — the storage service and the network-state service.
category: app
scope: A whole Angular instance (the app source).
gate: deterministic/check-no-direct-browser-apis.py
actions: create, audit, fix
---

# RULE — no-direct-browser-apis (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: `localStorage`, `sessionStorage` and `navigator.onLine` MUST be used ONLY through their
PORTS — the storage service (`core/storage`) and the network-state service (`core/services`). Any
direct use elsewhere breaks the Capacitor/PWA story and the single-source invariants. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This rule applies ONLY within Angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PORTS_AND_ADAPTERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no `app/**/*.ts` (outside the allowed ports and the vendored layers) contains
`localStorage`, `sessionStorage` or `navigator.onLine`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-no-direct-browser-apis.py`; `--action=audit` FAILs on
each direct use, naming the file (the allowed ports: storage.service.ts, network-state.service.ts,
working-memory.service.ts; the vendored `shared/{design,ux,core}` are skipped).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the app root.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
