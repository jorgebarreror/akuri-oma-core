---
file: logic-layer.md
doc-type: PATTERN
level: L3
area: A2
position: 3
title: LOGIC_LAYER
summary: The page logic layer lives in structured files under business/ — a typed state
  contract (seam), a state service (state + interaction + lifecycle), a data service (sole
  backend contact with real/mock adapters), typed models and fake data — decoupled from
  design and UX.
category: page
---

# LOGIC_LAYER — the page business layer

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the page logic layer is everything that makes the view work, in structured files under `business/`, decoupled from design.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This statement is stated per technology.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PORTS_AND_ADAPTERS (contract = port; service/mock = adapters).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L3 · Governs `.../pages/<page>/business/` · Type: definition (the logic layer)

> **CAPA LÓGICA = el estado de la vista + la interacción + los datos + los modelos +
> el ciclo. Todo vive en archivos estructurados dentro de `business/`. No conoce el diseño.**

## Structured files

```
business/
  contracts/<page>.state.contract.ts   ← the SEAM (typed interface) the visual layer depends on
  state/<page>.state.service.ts        ← state + interaction + lifecycle (implements the contract)
  data/<page>.data.service.ts          ← sole backend contact; owns the mock switch; same contract for both
  data/<page>.mock.data.ts             ← fake data, SAME type as the real data (look & feel / offline)
  models/<page>.model.ts               ← typed page models (read/write)
```

Evidence: `core/services/working-memory.service.ts` (snapshot), `ThemeService.isMockData()`
(global mock default) and pages that already use `business/contracts/*.state.contract.ts`.

## State and interaction

- **State** = read-only signals: `isLoading`, `error`, `isEmpty`, `offline`, `data` (+ computed).
- **Interaction** = actions (commands) on the state service. A section fires an action; it
  never mutates a signal. Direction is always `section → action → (data service)`.
- **Single owner**: only the state service mutates its state.

## Data: one port, two adapters

- `data.service.ts` is the page's **sole** backend contact (api-sdk; never raw HTTP).
- It offers **the same typed contract** for the real adapter and the mock adapter.
- The mock switch (`useMock`/`isMockData`) lives **only here**; `state`, `sections`,
  `integrators` and the page never branch on it. Default comes from the global
  `ThemeService.isMockData()`.

## Lifecycle (implemented here)

- **M1 OPEN** — declare the initial state and run the primary load (if data-driven).
- **M2 INTERACT** — actions update state; the view reacts.
- **M3 CLOSE** — idempotent teardown (no dangling subscriptions/timers; cancel in-flight).
- **M4 RESUME** — declare `lifecycle.snapshot` in the descriptor; on entry read the snapshot
  first (via `WorkingMemoryService`), and only fall back to the backend when it is too old
  or absent.

## Invariants (MUST)

1. The visual layer depends on the **contract**, not on the concrete service.
2. `business/**` never imports the design layer.
3. The mock switch is isolated to `business/data`.
4. A state service has its state contract.
5. Files under `business/` use the canonical folders and suffixes.

## Enforced by

`business-layer-structure`, `state-contract-required`, `mock-switch-isolated`,
`logic-no-design-import`.

## Out of scope / limits

- Design and UX are **fully decoupled**: how the view looks is not here.
- Which of these files a page needs depends on its complexity level (levels pattern).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the layer holds when the gate set of the logic-layer rules returns exit 0 over
the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
