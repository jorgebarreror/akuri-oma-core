---
file: logic-layer.md
doc-type: PATTERN
level: L3
area: A2
position: 3
title: PATTERN_LOGIC_LAYER
summary: The Next.js logic layer — a declared contract (state seam) plus a data layer
  (sole backend contact) plus an optional isolated mock; the view imports only the contract.
category: architecture
---

# PATTERN — logic-layer (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the page's logic lives behind a contract; the view depends on the seam, never
on the implementation.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOGIC_UI_DECOUPLING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONTRACT_FIRST.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: `<page>.contract.ts` (seam) · `<page>.data.ts` (sole backend contact) ·
`<page>.mock.ts` (isolated switch). Guaranteed by `state-contract-required`,
`business-layer-structure` and `mock-switch-isolated`.

```ts
// orders.data.ts — the SOLE backend contact; mock ⇄ real is the only switch.
import { ordersMock } from "./orders.mock";
export async function loadOrders(): Promise<Order[]> {
  const useMock = process.env.NEXT_PUBLIC_MOCK !== "false";
  return useMock ? ordersMock() : fetch("/api/orders").then((r) => r.json());
}
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when the logic-layer rules pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
