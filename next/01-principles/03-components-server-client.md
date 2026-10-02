---
file: 03-components-server-client.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 4
title: PRINCIPLE_SERVER_CLIENT
summary: The server/client boundary — server components by default, "use client" only
  where an interaction or a hook demands it, and data always fetched through the data
  layer, never from a client component.
---

# 03 — Components, server and client

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: where the boundary is and why: server components render and fetch; client
components hold interaction and are marked explicitly.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SERVER_CLIENT_BOUNDARY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SOLE_BACKEND_CONTACT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: a component is a SERVER component by default. It is a CLIENT component only
when it needs state, an effect, an event handler or a browser API — and then it declares
`"use client"` on its first line.

WRITE RULE: a client component never calls `fetch(` directly; data flows through the
page data layer (server fetch / server actions / route handlers). — MUST NOT

WRITE RULE: the boundary is pushed as far down as possible: a client leaf, never a whole
page, unless the page is inherently interactive. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when `client-component-directive` and
`no-client-fetch-in-page` pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
