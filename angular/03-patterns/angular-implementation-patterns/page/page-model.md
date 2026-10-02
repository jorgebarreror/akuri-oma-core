---
file: page-model.md
doc-type: PATTERN
level: L3
area: A2
position: 2
title: PAGE_MODEL
summary: A page is a VIEW shown on a device, with a lifecycle (open → interact → close →
  resume) and a single descriptor; it has two decoupled layers (logic and visual) united
  by the descriptor, never mixed.
category: page
---

# PAGE_MODEL — what a page is

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: a page is a VIEW shown on a device, with a lifecycle and a single descriptor, built from two decoupled layers.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (this statement is stated per technology; React/Next restates it in its own pack).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOGIC_UI_DECOUPLING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L3 · Governs `.../pages/<page>/` · Type: definition (the model every page follows)

> **PÁGINA = una VISTA que un dispositivo muestra, con un ciclo de vida y un
> descriptor. La vista es ESTADO, no plantilla.**

## Two layers, one bridge

A page is built from two layers that do not know each other, united by one descriptor:

```
┌─ CAPA LÓGICA  (business/)  ── estado · interacción · datos · modelos · ciclo
│      ↑ contrato (seam tipado)
│   DESCRIPTOR ÚNICO  (pageMetadata): identidad · ui · logic · seo · ai · lifecycle
│      ↓ contrato
└─ CAPA VISUAL  (page orchestrator → sections | integrators + design-system) ── solo render + disparar acciones
```

- **Capa lógica** — everything that *makes the view work*; lives in `business/` (see
  `logic-layer`). It MUST NOT import the design layer.
- **Capa visual** — graphic design + UX; **the page orchestrator is the composition root
  (it does the work of the old universal integrator)** and consumes the state contract,
  passing data down to **dumb sections via `@Input`s** (sections never inject the state).
  Any logic kept in the page is **UX logic**, never business logic. It MUST NOT reach the
  backend (see `no-http-client-in-page`).
- **Descriptor** — the bridge, not the owner: it declares identity, structure, logic,
  seo/ai and lifecycle. Set by the **page**, never by a section. Levels are **declared**
  here, never inferred (declare-don't-infer).

## Lifecycle (M1–M4)

Every page has a minimum lifecycle of four moments:

| # | Moment | Meaning | Owner |
|---|--------|---------|-------|
| **M1** | OPEN (initial render, no user) | the view shows a declared initial state (loading → data, or empty/error/offline); a primary load runs if the page is data-driven | state service |
| **M2** | INTERACT | the user uses page elements that change what exists; the view reacts to state | state service (actions) |
| **M3** | CLOSE | the page closes without leaving open processes (idempotent teardown) | state service / page |
| **M4** | RESUME | a carried-over active view is reconstructed from a snapshot without repeating the whole lifecycle | state service + working memory |

M4 rule: on entry, **read the snapshot first**; if it is too old or absent, read from the
backend. M3 rule: tear down subscriptions/timers and cancel in-flight work.

## The descriptor (single, per page)

```
pageMetadata.set({
  // identity
  page, route, layout, module,
  // structure (visual half)
  ui:     { containers, rows, sections, fields },
  // logic half
  logic:  { dataModels, services, components, formValidation },
  // metadata
  seo:      { title, description, canonical, robots, openGraph },
  ai:       { summary, entities, capabilities, actions, sources },
  lifecycle:{ load, snapshot: [{ key, ttlMs, restore }], onExit },
});
```

One descriptor serves three consumers at once: the **audit** (declared = built), the
**SEO / AI-SEO**, and the **in-app agent** (page knowledge). Keep the two halves
(`ui` / `logic`) distinct so neither layer sees the other's half.

## The orchestrator declares its architecture (comments)

Besides the machine-readable descriptor, the orchestrator MUST carry a **human-readable,
declarative** architecture block in its comments (marker `@akuri-page`): declare, don't
infer. It states what the page IS and how it is composed — the reader does not have to
infer the architecture from the code.

```ts
/**
 * @akuri-page
 * page:      invesmarket-property-detail
 * route:     /main/invesmarket/property-detail
 * layout:    main-layout
 * view:      VL2 — orchestrator composes sections (no integrator)
 * function:  FL2 — read + local interaction
 * spine:     page → area(header) + area(body) → section*
 * sections:  header-title, header-action-buttons, body-*
 * logic:     business/state/invesmarket-property-detail.state.service.ts
 * lifecycle: OPEN primary load · RESUME via working memory (ttl 24h)
 */
```

Required keys: `page`, `route`, `view`, `function`, `spine`. Optional: `layout`,
`sections`, `logic`, `lifecycle`. Enforced by `page-architecture-declared`.

## Invariants (MUST)

1. The view is **state**: sections are **dumb** and render what the orchestrator passes
   them via `@Input`s; they never inject state, load data or mutate signals.
2. Exactly one owner of the page state (the state service); nothing else mutates signals.
3. The layout is the only artifact that renders `<router-outlet>`.
4. The logic layer and the visual layer never import each other.
5. Every page declares its descriptor (`page-descriptor-declared`); its levels (`functionLevel`, `viewLevel`) are DECLARED, never inferred.

## Enforced by

- `page-descriptor-declared` — the descriptor exists.
- `logic-no-design-import` — the two layers stay decoupled.
- `business-layer-structure`, `state-contract-required`, `mock-switch-isolated` — the logic layer shape (see `logic-layer`).
- `no-http-client-in-page`, `component-file-suffix`, `component-filename-kebab-case` — the visual layer shape.

## Out of scope / limits

- Page **complexity levels** (which moments/snapshot/adapters a page requires) are defined
  in the levels pattern, not here.
- Cross-page shared state is not this pattern.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the model holds when the page declares its descriptor, the two layers do not
import each other, and the state has a single owner.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
