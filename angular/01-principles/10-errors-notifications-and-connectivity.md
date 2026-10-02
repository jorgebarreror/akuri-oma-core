---
file: 10-errors-notifications-and-connectivity.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 11
title: PRINCIPLE_ERRORS_NOTIFICATIONS_AND_CONNECTIVITY
summary: How an Akuri-OMA instance handles failure at every level — three error levels
  (transport/backend/browser) funnel into ONE notification channel, a single confirm dialog, and
  ONE connectivity signal that informs and refreshes.
---

# 10 — Errors, notifications & connectivity

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: where every failure is caught, how it reaches the user, and how the app informs and
refreshes on connectivity changes.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_FAILURE_CHANNEL.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Three levels in, one channel out

## 1. The THREE levels of failure

| Level | Caught by | Classified as |
|---|---|---|
| **Transport/connection** | `network.interceptor` (status 0) | offline → the connectivity layer informs |
| **Backend-reported** | `error.interceptor` | `toApiError`: 5xx backend, 4xx client |
| **Local/browser** | `GlobalErrorHandler` + `provideBrowserGlobalErrorListeners` | uncaught error/rejection |

Every level LOGS through `LoggerService` (the telemetry seam). Only BACKEND/CLIENT errors raise a
notification from the interceptor; TRANSPORT errors are left to the connectivity layer (no
per-request spam); a request can opt out with the `X-Silent` header.

## 2. ONE notification channel

`NotificationService` (`core/notification`) is the single channel; the root host
`app-notification-host` paints it with the design-system `ds-notification` (tones aligned). Pages,
interceptors and the error handler all push HERE — never their own toast. `ConfirmService` +
`app-confirm-host` is the single confirm dialog (pages `await confirm.confirm({...})`).

## 3. ONE connectivity signal that INFORMS and REFRESHES

`NetworkStateService` is the only "online" source, fed by Capacitor Network + web events + the
transport (see 08-offline-and-pwa). On a TRANSITION it (a) **informs** through
`ConnectivityNotifierService` and the offline banner, and (b) **refreshes**: it emits
`reconnect$` so data services re-emit a refresh and states reload, while the `SyncService` flushes
the outbox.

## 4. What NOT to do

- No `try/catch`-and-silence; no `console.log` as the error channel — use `LoggerService`.
- No component rendering its own toast/banner/confirm — use the single hosts.
- No second "online" check (`navigator.onLine` in a component) — read the one signal.

## Where each idea is enforced

`core/error/{api-error, global-error.handler}`, `core/interceptors/{network, error}.interceptor`,
`core/notification/notification.service.ts` + the notification host, `core/confirm/confirm.service`
+ the confirm host, `core/services/network-state.service.ts` + `core/connectivity/…`, `LoggerService`,
and the `instance-conformance` gate (their presence).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when the three levels are caught, everything funnels into the one
notification channel, there is one confirm dialog, and connectivity informs + refreshes through
the single signal.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
