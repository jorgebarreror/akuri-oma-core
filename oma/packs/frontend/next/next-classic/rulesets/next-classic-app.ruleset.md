---
file: next-classic-app.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_NEXT_CLASSIC_APP
summary: >-
  The named selection of gates a classic Next.js App Router app must satisfy: the
  neutral conventions from next-base, the route layout and the drift gate that rejects
  the OMA page anatomy.
technology: next
applies-to: repo
rules: [next-component-filename-pascal-case, next-module-filename-kebab-case, folder-feature-not-type, route-file-suffix, client-component-directive, no-direct-browser-apis, single-notification-channel, no-raw-img, instance-conformance, classic-route-layout, no-oma-anatomy]
---

# RULESET — next-classic app

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: classic Next.js keeps the traditional App Router shape: route folders with
`page.tsx`/`layout.tsx`, server components by default, client components behind
`"use client"`, data in services or the server component. It includes the neutral
conventions from `next-base`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next; variant=classic.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLASSIC_APP_ROUTE (page + layout + component + service).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: neutral from `next-base`:
  - `next-component-filename-pascal-case` — JSX component files are PascalCase.
  - `next-module-filename-kebab-case` — non-component modules are kebab-case.
  - `folder-feature-not-type` — feature folders are named by their feature.
  - `route-file-suffix` — HTTP handlers live in `route.ts`.
  - `client-component-directive` — hook-using `.tsx` files declare `"use client"`.
  - `no-direct-browser-apis` — server components never touch browser globals.
  - `single-notification-channel` — one notification channel; no native dialogs.
  - `no-raw-img` — images use `next/image`.
  - `instance-conformance` — App Router shape (`app/` + `tsconfig.json`).

WRITE INFO: classic:
  - `classic-route-layout` — every `page.tsx`/`layout.tsx` exports a default component.
  - `no-oma-anatomy` — drift: no `business/`, data/contract/mock layer or `@akuri-page`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in its
pack or in `next-base`, and all belong to technology `next`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
