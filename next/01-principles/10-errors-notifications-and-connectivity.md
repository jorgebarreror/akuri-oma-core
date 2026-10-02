---
file: 10-errors-notifications-and-connectivity.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 11
title: PRINCIPLE_ERRORS_NOTIFICATIONS_AND_CONNECTIVITY
summary: Errors, notifications and connectivity in Next.js — error boundaries per segment,
  one themed notification channel, enumerated error scenarios and a connectivity state.
---

# 10 — Errors, notifications and connectivity

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how failures are caught, shown and recovered, and how connectivity is
reported.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ERROR_BOUNDARIES.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_CHANNEL.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: each segment may declare `error.tsx` / `not-found.tsx` boundaries; the app
notifies through ONE themed channel; the page-spec ENUMERATES its error scenarios
(unauthenticated, forbidden, not_found, validation, conflict, offline, dependency_failure).

WRITE RULE: no native browser dialog (`alert`/`confirm`/`prompt`); use the single DS
notification channel. — MUST NOT

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when `single-notification-channel` passes and page-specs
enumerate their error scenarios.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
