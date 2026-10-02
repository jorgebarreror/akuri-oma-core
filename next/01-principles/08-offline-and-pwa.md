---
file: 08-offline-and-pwa.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 9
title: PRINCIPLE_OFFLINE_AND_PWA
summary: Offline and PWA in Next.js — a service worker, a manifest, and an explicit
  offline/connectivity state per page; the shell degrades gracefully.
---

# 08 — Offline and PWA

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how the app behaves without connectivity and how it becomes installable.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PROGRESSIVE_ENHANCEMENT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DEGRADE_GRACEFULLY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the app ships a manifest and a service worker (cache-first for the shell,
network for data), and every data-driven page declares an offline state alongside
loading/empty/error.

WRITE RULE: a page declares the `offline` state when it depends on the network. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when pages declare the offline state (page-spec `states`).

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
