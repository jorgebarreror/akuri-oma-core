---
file: page-messages.md
doc-type: PATTERN
level: L3
area: A2
position: 12
title: PAGE_MESSAGES
summary: >-
  en: How a page handles messages — the surface (toast | banner) is a page
  DECISION, intentional and DECLARED in the page descriptor; a bus routes producers
  to it and success is always a toast. es: Cómo una página maneja mensajes — la
  superficie (toast | banner) es una decisión DECLARADA de la página.
category: page
---

# PAGE_MESSAGES — the page's message surface (declared, not fixed)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: a page carries errors/warnings/info/success somewhere. WHICH surface
carries them is a PAGE DECISION — intentional and DECLARED — never a global rule.
es: la superficie de mensajes de una página es una decisión declarada, no una regla fija.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SEAM_PORTS_AND_ADAPTERS; ARCH_PATTERN=DECLARED_BEHAVIOR.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L3 · Governs `.../pages/<page>/` messages · Type: declared-behavior pattern

WRITE INFO: two surfaces exist: the **PAGE BANNER** (`DsPageBannerService`, rendered in
the page header) and the **TOAST** (`DsToastService` + `ds-toast` atom, rendered by a
single `ds-toast-host` in the shell).

### SECTION 02-THE-DECLARATION

WRITE RULE: the page DECLARES its surface in the descriptor:
`ThemeService.pageMetadata.set({ …, messages: 'toast' | 'banner', toast?: { position?,
duration? } })`. — MUST
WRITE INFO: `messages` selects the surface for `error | warning | info`; `success` is
ALWAYS a toast (a banner does not justify it). The toast POSITION is declared
(default `top-right`) and every toast auto-dismisses after a few seconds.

### SECTION 03-THE-BUS

WRITE INFO: producers never touch a surface directly: they call
`DsMessagesService.emit(tone, message, source?)`, which ROUTES by the current page's
declaration (`error|warning|info` → the declared surface; `success` → toast).

WRITE RULE: producers are the FAB (dev buttons), the browser errors
(`GlobalErrorHandler` → `source:'app'`) and the backend errors (the HTTP interceptor →
`source:'api'`). — MUST
WRITE RULE: a page that owns errors (a header `section-banner` rendering
`DsPageBannerService`) DECLARES `messages: 'banner'`; otherwise the default is `toast`. — SHOULD

### SECTION 04-CERTIFICATION

WRITE INFO: the mock and the dev tooling are DEV-ONLY; the DECLARATION stays as page
metadata. A declared `messages: 'banner'` with no banner section is a mismatch to catch.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when every message reaches the page's DECLARED surface and
no producer bypasses the bus.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
