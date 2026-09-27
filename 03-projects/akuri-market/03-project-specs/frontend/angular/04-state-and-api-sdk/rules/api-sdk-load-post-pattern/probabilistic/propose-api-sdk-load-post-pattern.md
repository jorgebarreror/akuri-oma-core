# Proposer — api-sdk-load-post-pattern

Propose a rule: a backend-connected page follows a FIXED lifecycle through its state service,
driven by the data service: primary load on init, secondary loads on action/parameter change,
and writes through a submit path. Every round-trip is observable via signals.

## What it covers
- Primary load: constructor/effect on init → data-service call → loading/error/data signals.
- Secondary load: parameter/user-triggered reloads use the SAME transition; sections re-render
  by signal change, never imperative DOM.
- Write/submit (create, update, delete): validate → submitting signal → matching data-service
  write → success/error + outcome + refresh.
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