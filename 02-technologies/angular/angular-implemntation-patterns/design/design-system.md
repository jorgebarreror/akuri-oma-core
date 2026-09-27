---
file: design-system.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: DESIGN_SYSTEM
summary: Reusable UI must be centralized; if every page hand-rolls its own buttons, tables and
category: design
---

# AI-05 Design System — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Reusable UI must be centralized; if every page hand-rolls its own buttons, tables and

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

WRITE INFO: > Level L4 · Arena A3 · Governs `projects/invesnetwork/src/app/shared/design` · Type: implementation

## Problem

Reusable UI must be centralized; if every page hand-rolls its own buttons, tables and
alerts, the app is visually inconsistent, hard to maintain, and auditable only by
eyeballing. Akuri-OMA requires a single **design system** that pages consume and never
re-implement.

## When to use it

Any page/section that renders UI must consume `ds-*` components and `--ds-*` tokens
from the design system. New reusable primitives are added to the DS **build-on-demand**
(only when a declared consumer exists).

## Solution / implementation in this stack

**Design system = tokens + `ds-*` component catalog + system services + showcase**,
all under `shared/design` (the DS is the ONLY owner of look-and-feel; `shared/ux` and
modules sit above it — see AI-08).

```
projects/invesnetwork/src/app/shared/design/
  index.ts                  ← barrel
  tokens/                   ← semantic tokens (AI-06): primitives/ + composites/
  components/               ← the ds-* catalog (alert, badge, breadcrumb, button, chart,
                              empty-state, form, icon, kpi-card, layout, menu, modal, nav,
                              notification, pagination, surface, table, tabs, toast, …)
  system/                   ← runtime services: theme, viewport, language, banner,
                              ds-inspector, network-state, font-loader, breakpoint-observer
  fonts/  showcase/  theme.css
  docs/                     ← a11y.md, frontend-lient-specification-ui.md, amendments
```

Real A3 component examples (`components/`): `alert/alert.component.ts`,
`table/table.component.ts` (with `DsTableColumn` config like `{ key, label, width, format }`),
`kpi-card/`, `empty-state/` … Each is a standalone `@Component` with `ds-` prefixed
selector, `ChangeDetectionStrategy.OnPush`, and `var(--ds-*)` styles only.

**Build-on-demand**: a ds-* component is created only when a page/UX component declares
its consumer (rule `build-on-demand`). The catalog exports through `components/index.ts`
(`@shared/design/components`).

**System services** (`system/services/`): `theme.service.ts` (theme mode + page
metadata contract used by every page, AI-03), `viewport.service.ts`, `language.service.ts`
(`LANGUAGE_SERVICE`), `network-state.service.ts`, `ds-inspector.service.ts`,
`banner.service.ts`/`ds-page-banner.service.ts`, `font-loader.service.ts`,
`breakpoint-observer.service.ts` — the DS runtime, provided at `app.config.ts` level.

Invariants (MUST):
1. Pages/sections consume DS components; they never define new visual primitives.
2. `ds-*` components are standalone + OnPush + token-only styles (AI-06).
3. DS MUST NOT depend on `modules` or `shared/ux` (direction is `ux → design`,
   `modules → design`, never the reverse) — `source-layout.md` frontend rules.
4. DS components use only the sanctioned icon channel (Lucide via `ds-icon` /
   `inves-icon.provider`), never raw inline `<svg>` or icon-font glyphs (ÁREA B
   `how-to-conform-design-system` STEP D3).
5. Showcase lives in the DS (`showcase/`) so components have a canonical demo.

## Out of scope / limits

- Creating a ds-* component is `how-to-ds-create` / `how-to-ds-component` (A2
  `02-design-system/how-tos`); this doc states where it lives and the invariants.
- Tokens and their rules are AI-06.
- The UX layer (application components) is AI-08.
- Design-system conformance recipe: `angular-akuri-oma-page/how-to/design/how-to-conform-design-system`.

## Deterministic gate and status

- `check-component-usage` (ÁREA B) reads `tools/03-audit-design/ds.contract.json`
  (catalog + exclusions); pages/sections only use catalog components.
- A2 reference: `akuri-market/03-project-specs/frontend/angular/02-design-system/`
  (rules `design-system-consumption`, `ds-layout-modular`, `build-on-demand`).
- **Status:** ✅ in use — full catalog under `shared/design/components/`, runtime under
  `shared/design/system/`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
