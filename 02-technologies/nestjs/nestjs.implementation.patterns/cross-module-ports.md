---
file: cross-module-ports.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: CROSS_MODULE_PORTS
summary: Modules must not couple directly. A file importing another module's internals
category: nestjs.implementation.patterns
---

# Cross-Module Ports (official mode) — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Modules must not couple directly. A file importing another module's internals

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L4 · Arena A3 · Governs every `import` between modules under `src/modules/` ·
> Type: implementation · Base: Hexagonal (P1) — the *concept* (only ports cross
> boundaries) is architectural; this is the NestJS **official mode**.

## Problem

Modules must not couple directly. A file importing another module's internals
(use-case, entity, service, controller) creates hidden coupling, initialization
cycles in NestJS DI, and leaks the provider's implementation into consumers.
Grouping by supradomain is navigational — it does NOT create an import layer.

## When to use it

- **Always**, for any cross-module reach. There is no "small exception".
- Applies inside the same supradomain too: `mod2 != mod` is a violation regardless
  of supradomain.

## Solution / implementation in this stack — the official mode

Only **two legal bridges** exist between modules:

1. **`.module.ts` files** — the NestJS module (`imports:`/`exports:`), the only
   sanctioned file type to reference another module.
2. **Declared ports** — a **consumer-owned port** (token + contract) plus the
   provider-side **adapter** that implements it.

### Two sanctioned wiring modes

**Mode A — Port-consumer (in-module ports).** Default for business-to-business
reach. The CONSUMER declares the port it needs, with the consumer's own semantics,
inside its own `domain/ports/` (or `domain/contracts/ports-repository/`). The
PROVIDER's module exports the provider repository token. The consumer's module
`imports: [ProviderModule]` and its adapter consumes the provider token.

```
inventory-stock/                                (consumer)
├── domain/ports/delivery-note.reference.port.ts      # DELIVERY_NOTE_REFERENCE (consumer-owned)
└── infrastructure/repositories/delivery-note.reference.adapter.ts
    # implements DeliveryNoteReferencePort by injecting DELIVERY_NOTE_REPOSITORY
    # imported from delivery-notes/domain/ports/  ← port-only, never internals
inventory-stock.module.ts
    imports: [DeliveryNotesModule]               # .module.ts bridge
    providers: [{ provide: DELIVERY_NOTE_REFERENCE, useClass: DeliveryNoteReferenceAdapter }]
delivery-notes/                                 (provider)
├── domain/ports/delivery_note.repository.port.ts      # DELIVERY_NOTE_REPOSITORY (exported)
└── delivery-notes.module.ts                     # exports: [DELIVERY_NOTE_REPOSITORY]
```

**Mode B — Global-shared (shared contract).** For platform-wide contracts that many
modules consume. The consumer-owned port + token live in `@/shared/contracts/ports/`
(the consumer defines semantics); the provider implements the adapter INSIDE itself
and it is registered `@Global` in the **composition root** (`app.module.ts`) — the
single sanctioned place that knows both sides. No consumer imports the provider.

### Forbidden (violations)

- Importing provider **internals**: use-cases, entities, services, controllers,
  infrastructure paths.
- **Re-exporting the provider's own port from `@/shared/contracts/`** as if shared —
  that is still provider coupling.
- Direct **service-to-service** imports between modules.
- Cross-module **events** except through the event emitter / outbox engine
  (choreography, see `outbox-engine.md`).

### Opt-out

`@akuri-exempt` on a single file: explicit, justified, reviewed opt-out (tracked in
the module's `05-warnings.md`). It is a rare exception, not a default.

### Composition root

`src/app.module.ts` is the only place that may register both sides of a
cross-module contract (Mode B adapters, engines `@Global`). Modules never do it.

## Out of scope / limits

- Does not define the *content* of the port (that is domain modeling).
- Idempotency of the call itself is the engine's concern (`idempotency-engine.md`),
  not the port's.

## Deterministic gate and status

- `check-cross-module-imports` (per-module, via the module audit orchestrator).
- `deterministic/check-cross-module.py --repo <root>` (whole-tree scan of
  `from '@/modules/<supra>/<mod>'` where `mod != own`; honors `@akuri-exempt`).
**Status: ✅ in use** — Mode A proven in `invesback` (`inventory-stock` ←
`delivery-notes`); Mode B precedent in the engines (`@Global` + composition root).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
