---
file: ux-layer.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: UX_LAYER
summary: Reusable application components (a property card, a KPI grid, a filter bar) are too
category: design
---

# AI-08 UX Layer — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Reusable application components (a property card, a KPI grid, a filter bar) are too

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

WRITE INFO: > Level L4 · Arena A3 · Governs `projects/invesnetwork/src/app/shared/ux` · Type: implementation
> Document of record: `shared/ux/README.md` — **DS-UX-STD-001 · Status: ACTIVE · 2026-09-08**

## Problem

Reusable application components (a property card, a KPI grid, a filter bar) are too
specific to live in the design system, but too shared to live inside one module. If
every module re-builds them, they diverge; if they go into the DS, the DS grows
business vocabulary it must not own.

## When to use it

When a reusable piece composes 1+ `ds-*` components with business vocabulary (real
estate, flows, lists) and has at least one declared consumer. It is the layer
**above** `shared/design`, **below** the modules.

## Solution / implementation in this stack

**The UX layer** (`shared/ux/`) is a set of `ux-*` application components built ON TOP
of the design system, per **DS-UX-STD-001** (8 invariants, canonical in `ux/README.md`):

```
projects/invesnetwork/src/app/shared/ux/
  index.ts                    ← single barrel
  <name>/
    <name>.component.ts       ← standalone + OnPush, selector ux-<name>
    <name>.types.ts           ← component domain types (when applicable)
```

Real A3 catalog: `activity-timeline`, `agenda-list`, `alert-panel`, `card`, `chart-card`,
`crud-actions`, `dashboard-actions`, `dashboard-designer`, `dashboard-layout`,
`dashboard-shell`, `data-table-card`, `filter-bar`, `header`, `kpi-grid`, `list-actions`,
`page-banner`, `page-title`, `pipeline-list`, `progress-item`, `property-card`,
`quick-actions`, `recent-list`, `section-outlet`, `side-box`, `skeleton`, `toggle`.

Invariants (MUST — DS-UX-STD-001):
1. **Single direction:** `shared/ux` imports from `shared/design` and `--ds-*`/`ds-*`.
   NEVER the reverse (a `ds-*` never imports from ux).
2. **Selector `ux-<name>`** separates them from the universal `ds-*`.
3. **Standalone + OnPush**, signals API (`input()`/`output()`), NO own state services
   (the module provides them).
4. **Tokens-only**: `var(--ds-*)` + Tailwind utilities that resolve to tokens. Hardcoded
   colors, off-scale spacing, and non-Lucide icons forbidden (`tools/check-colors.mjs`).
5. **No business DTOs**: they receive domain types defined in their own `types.ts`;
   the consumer maps its DTO to the component type.
6. **Icons** via `ds-icon` with the curated Lucide registry; no inline `<svg>` outside
   `ds-icon`, no `fa-*`.
7. **Single barrel**: `shared/ux/index.ts` exports all components.
8. **With consumer**: a ux component is created only with a declared consumer
   (feature/module) — **build-on-demand**. No consumer = no construction.

## Out of scope / limits

- The design system (`ds-*`) is AI-05; the UX layer depends on it, never the reverse.
- Page/section anatomy (where ux components are placed) is AI-03/AI-07.
- Creating/showcasing a component: `how-to-ds-component`/`how-to-ds-create` (A2) —
  the UX variant follows the same recipe with `ux-` naming.

## Deterministic gate and status

- Same color/token gates as the DS: `tools/check-colors.mjs`, `check-semantic-tokens`,
  `check-icons` (ÁREA B contract).
- Invariants 1–8 are the review contract for every new `shared/ux/*` addition
  (documented as DS-UX-STD-001, ACTIVE 2026-09-08).
- **Status:** ✅ in use — `shared/ux/` catalog in the production app.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
