---
file: 08-offline-and-pwa.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 9
title: PRINCIPLE_OFFLINE_AND_PWA
summary: How an Akuri-OMA instance behaves OFFLINE — the app shell (PWA service worker / Capacitor
  bundle), a SINGLE connectivity source of truth, a data policy (last-known + working memory,
  mutations blocked with a clear UX, extensible to an outbox) and a storage PORT (localStorage ⇄
  Capacitor Preferences).
---

# 08 — Offline & PWA

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how the app behaves with no connection, and how that is the SAME code for the
browser (PWA) and for Capacitor (native iOS/Android).

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide). Optionally PWA (`@angular/service-worker`)
and Capacitor (`@capacitor/core` + platform plugins).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PORTS_AND_ADAPTERS (network + storage ports, web and native adapters).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Offline is a PORT, not a special case

## 1. The four layers

```
1. APP SHELL      the app OPENS offline (HTML/JS/CSS/fonts/logos/icons)
2. CONNECTIVITY   one signal: online | offline
3. DATA           what the user sees, and what happens to writes
4. STORAGE        where durable state lives (session, working-memory, theme)
```

## 2. App shell: PWA and Capacitor are the SAME build

- **Browser (PWA)**: `@angular/service-worker` caches the shell so it loads offline. The app is
  installable through `public/manifest.webmanifest` (`display: standalone`, icons, theme_color).
- **Capacitor (native)**: the SAME `dist/` is bundled INSIDE the app — the shell is always
  available. The service worker is for the browser/PWA; the native webview does not need it.
- **One build, two runtimes.** The only runtime difference is detected by `PlatformService`
  (`isNative`, `platform`, `isPwa`), never by environment branches sprinkled in the code.

## 3. Connectivity: ONE source of truth

`NetworkStateService` (`core/services`) is the ONLY connectivity signal; the offline banner and
any guard read it. It is fed, in priority order, by:

1. **Capacitor Network** (`@capacitor/network`) when native — the reliable native status;
2. **web events** — `window` `online`/`offline` + `navigator.onLine` (PWA/browser);
3. **transport failures** — the `network.interceptor` marks offline on a `status 0` (DNS/CORS/
   aborted) and online on any success. This is the safety net when events lie.

Nothing else decides "online".

## 4. Data: last-known first, CAPTURES queued

- **Read**: the page STATE keeps its last loaded data; the **working memory (M4)** carries a
  snapshot across navigations. The PWA SW `dataGroups` use `freshness` (network-first with a
  short timeout, then cache) for `assets/i18n/**` and `/api/**`, so a stale read is still served.
- **Write — the OUTBOX (on-site captures: inspections, audits)**: a write made OFFLINE is NEVER
  lost. It goes to the **OUTBOX** (`core/offline/outbox.service.ts`), a durable queue of the
  intended API operations (`method · url · body · a CLIENT idempotency key · attempts`), and is
  replayed by the **SyncService** when connectivity returns (or on demand). The page applies the
  change LOCALLY (optimistic) so the inspector keeps working in the field. This is the canonical
  flow for FIELD DATA CAPTURE: capture offline → sync on reconnect.
  - **Idempotency**: every queued write carries a client key (`X-Idempotency-Key`) so a retried
    sync never duplicates a record.
  - **Errors**: a NETWORK error / 5xx keeps the op pending (retry later); a 4xx marks it `failed`
    for the user to fix. The sync indicator shows the pending count and allows "Sync now".
  - **Evidence (photos/media)**: files captured in the field are stored locally (Capacitor
    Filesystem) and the outbox entry references them; the sync uploads them — the SAME outbox, not
    a parallel mechanism.
- The DATA ORIGIN (api-sdk ⇄ mock, toggled from the FAB) is orthogonal: the MOCK origin works
  fully offline by design (it is local), which is also how offline UX is demonstrated.

## 5. Storage: a PORT, not a hard dependency

`StorageService` (`core/storage`) is the single storage seam: `localStorage` on the web and
**Capacitor Preferences** (`@capacitor/preferences`) on native (more durable). Durable state
(session, theme cache) goes through it. The **working memory stays `sessionStorage`**: it is
EPHEMERAL by nature (M4 view-state, not durable data).

## 6. What NOT to do

- No direct `navigator.onLine` scattered in components — use the one signal.
- No direct `localStorage` for durable state — use the port (Capacitor durability).
- No assuming the service worker runs under Capacitor — the shell is bundled there.
- No offline writes without a declared policy.

## Where each idea is enforced

Ports: `PlatformService`, `NetworkStateService`, `StorageService` (core). PWA config:
`ngsw-config.json` + `public/manifest.webmanifest`. The FAB/assistant toggles the DATA ORIGIN;
the shell renders the offline banner from the single signal.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when the app opens offline, there is exactly one connectivity
signal, reads fall back to last-known + working memory, writes are blocked (or queued) by a
declared policy, and all durable state goes through the storage port.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
