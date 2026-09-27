---
file: propose-api-sdk-state-pattern.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_API_SDK_STATE_PATTERN
summary: Propose a rule: within a page, the api-sdk is confined to ONE place — the data service.
category: probabilistic
scope: the probabilistic specification
---

# Proposer — api-sdk-state-pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule: within a page, the api-sdk is confined to ONE place — the data service.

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

WRITE INFO: Propose a rule: within a page, the api-sdk is confined to ONE place — the data service.
The state service orchestrates by consuming the data service; sections render from state.

## What it covers
- State service imports ONLY the page data service (+ models); never the api-sdk, never
  raw HttpClient, never a URL.
- Data service is the page's SOLE backend contact; injects api-sdk services; exposes typed methods.
- State owns the lifecycle signals (data/loading/error/submit outcome); data service exposes no signals.
- Sections/integrator are dumb: read state, never call data service or api-sdk.
- isMock switch lives in the data service; state logic is identical mock vs real.
- New operations go through OpenAPI → regenerate (api-sdk-freshness).

## What it does NOT cover
- Not WHEN loads/writes happen (that is api-sdk-load-post-pattern).
- Not that the api-sdk is the only contact (that is api-sdk-only-contact).
- Not the page structure (that is how-to-create-page / source-layout).

## Rationale
Observed in the AkuriMarket-platform reference (`modules/auth/pages/auth-login/business/`):
`AuthLoginDataService` injects `AuthenticationService`/`AuthPagesService` from the api-sdk and
exposes `loginWithCredentials()` etc.; `AuthLoginStateService` consumes the data service only,
orchestrates validation/status (`idle/submitting/success/error`), and maps errors. This rule
freezes that proven split so every page conforms.

## Conformance
The rule MUST contain a `> File:` header, MUST statements, the canonical keyword
(api-sdk-state-pattern), its gate (connection-checker, wiring audit), and NO placeholders.
Gate: `deterministic/check-api-sdk-state-pattern.py <rule.md> [--root --instance --app-root --page]`
exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
