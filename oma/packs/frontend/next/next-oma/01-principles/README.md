---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: PRINCIPLES_INDEX
summary: Index of the Next.js pack principles — how a Next.js instance is structured,
  routed, composed (server/client), split into pages and named. Read before coding.
---

# 01 — Next.js principles

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the philosophy of the pack explained general → specific. Read it before
touching code; it is the source the rules and mechanisms guarantee.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=APP_ROUTER_SEGMENTS; ARCH_PATTERN=SERVER_CLIENT_BOUNDARY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-PRINCIPLES

### SECTION 01-THE-LIST

WRITE INFO: the principles are:
  - `01-project-structure` — the App Router tree: `app/`, `layout.tsx`, `page.tsx`, `route.ts`.
  - `02-routing` — segments, layouts, groups and the file conventions.
  - `03-components-server-client` — the server/client boundary and `"use client"`.
  - `04-pages` — what a page is: a composition owning data and sections.
  - `05-naming` — PascalCase components, kebab-case modules, reserved lowercase files.
  - `06-environment-and-styling` — tokens, opt-in styling, layered config.
  - `07-modules` — the feature segment; no cross-module imports.
  - `08-offline-and-pwa` — service worker, manifest, offline state.
  - `09-authentication-and-permissions` — middleware guards, declared access.
  - `10-errors-notifications-and-connectivity` — error boundaries, one notification channel.
  - `11-creating-an-instance` — start from the skeleton; close with the rulesets.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: each principle is guaranteed by the pack rules and the page mechanism.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
