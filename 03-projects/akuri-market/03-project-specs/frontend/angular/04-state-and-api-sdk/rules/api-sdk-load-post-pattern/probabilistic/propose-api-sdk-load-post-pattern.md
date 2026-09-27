---
file: propose-api-sdk-load-post-pattern.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_API_SDK_LOAD_POST_PATTERN
summary: Propose a rule: a backend-connected page follows a FIXED lifecycle through its state service,
category: probabilistic
scope: the probabilistic specification
---

# Proposer — api-sdk-load-post-pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule: a backend-connected page follows a FIXED lifecycle through its state service,

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: Propose a rule: a backend-connected page follows a FIXED lifecycle through its state service,
driven by the data service: primary load on init, secondary loads on action/parameter change,
and writes through a submit path. Every round-trip is observable via signals.

## What it covers
- Primary load: constructor/effect on init → data-service call → loading/error/data signals.
- Secondary load: parameter/user-triggered reloads use the SAME transition; sections re-render
  by signal change, never imperative DOM.
- Write/submit (create, update, delete): validate → submitting signal → matching data-service
WRITE INFO: te → success/error + outcome + refresh.
- Data service exposes the CRUD set as SEPARATE methods — list/getById (loads) +
  create/update/delete (writes); never conflate a write in a load.
- Every round-trip observable (loading/data/error/submitting); no fire-and-forget.
- Same lifecycle for mock (showcase) and real akuri-back data.

## What it does NOT cover
- Not WHERE the sdk is contacted (that is api-sdk-state-pattern / api-sdk-only-contact).
- Not which operations exist (that is the OpenAPI contract / api-sdk-freshness).

## Rationale
Reference (AkuriMarket-platform): the `akuri-market-dashboard` state uses `effect(() => …)`
on init → `loadInspections()` → `loading.set(true)` → api call → `loading.set(false)`; a proper
data service splits load vs write. The `auth-login` state shows the submit path
(`submitLogin()`: validate → `isSubmitting` → `dataService.loginWithCredentials()` →
success/error). This rule makes the lifecycle deterministic and testable for every page.

## Conformance
The rule MUST contain a `> File:` header, MUST statements, the canonical keyword
(api-sdk-load-post-pattern / primary load / secondary load / submit), its gate
(connection-checker, lifecycle audit), and NO placeholders.
Gate: `deterministic/check-api-sdk-load-post-pattern.py <rule.md> [--root --instance --app-root --page]`
exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
