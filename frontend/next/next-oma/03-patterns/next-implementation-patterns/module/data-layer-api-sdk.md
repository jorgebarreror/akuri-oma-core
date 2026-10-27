---
file: data-layer-api-sdk.md
doc-type: PATTERN
level: L3
area: A2
position: 2
title: PATTERN_DATA_LAYER_API_SDK
summary: The Next.js data layer — the page's sole backend contact; it speaks the api-sdk
  on the server and hides the mock⇄real switch.
category: architecture
---

# PATTERN — data-layer-api-sdk (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: one door to the backend: the data layer, on the server, speaking the api-sdk.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SOLE_BACKEND_CONTACT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_SWITCH.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: the data layer names ports (the api-sdk), never a project-internal path; the
mock share the same types as the real.

```ts
// orders.data.ts (server) — the only file that knows the api-sdk.
import { api } from "@/api-sdk";
export const listOrders = () => api.orders.list();
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when `no-client-fetch-in-page` and `business-layer-structure`
pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
