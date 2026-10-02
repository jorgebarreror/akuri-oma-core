---
file: single-notification-channel.md
doc-type: RULE
level: L3
area: A2
position: 1
title: SINGLE_NOTIFICATION_CHANNEL
summary: The app has ONE notification channel — `core/notification/notification.service.ts`
  painted by a single host — and no second notification service.
category: app
scope: A whole Angular instance (the app root).
gate: deterministic/check-single-notification-channel.py
actions: create, audit, fix
---

# RULE — single-notification-channel (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the app MUST have ONE notification channel — the service
`core/notification/notification.service.ts` and a single host component
(`*notification-host*.component.ts`). Every level (interceptors, the global error handler, pages)
pushes HERE; no SECOND notification/toast service may exist. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This rule applies ONLY within Angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_FAILURE_CHANNEL.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: `core/notification/notification.service.ts` exists, a notification host component
exists, and NO other `*notification*.service.ts` exists. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-single-notification-channel.py`; `--action=audit`
FAILs when the channel/host is missing or a second channel is found.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the app root.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
