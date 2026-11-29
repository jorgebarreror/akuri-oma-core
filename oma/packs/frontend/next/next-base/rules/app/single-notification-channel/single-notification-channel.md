---
file: single-notification-channel.md
doc-type: RULE
level: L3
area: A2
position: 1
title: SINGLE_NOTIFICATION_CHANNEL
summary: In Next.js, the app notifies through ONE channel (the design-system notification
  component); native browser dialogs (alert/confirm/prompt) are forbidden.
category: app
scope: Next.js application code; it does NOT govern the design system internals nor other technologies.
gate: deterministic/check-single-notification-channel.py
actions: create, audit, fix
---

# RULE — single-notification-channel (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a single, themed notification channel; no native dialogs. — MUST NOT

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_CHANNEL.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=THEMED_FEEDBACK.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no `alert(` / `confirm(` / `prompt(`; use the design-system notification
component — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-single-notification-channel.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
