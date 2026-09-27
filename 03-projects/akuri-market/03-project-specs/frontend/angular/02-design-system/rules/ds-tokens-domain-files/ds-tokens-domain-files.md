---
file: ds-tokens-domain-files.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: DS_TOKENS_DOMAIN_FILES
summary: Design tokens MUST be organized by DOMAIN in a TWO-TIER layout under the tokens directory.
category: ds-tokens-domain-files
scope: the ds-tokens-domain-files specification
---

# Rule — ds-tokens-domain-files (tokens organized by domain, two tiers)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Design tokens MUST be organized by DOMAIN in a TWO-TIER layout under the tokens directory.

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

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/rules/ds-tokens-domain-files/ds-tokens-domain-files.md
> Level: L4 (per-technology) · Gate: structure-checker (token layout audit) · Kind: rule (boundary)

Design tokens MUST be organized by DOMAIN in a TWO-TIER layout under the tokens directory.
Tier 1 (PRIMITIVES) defines WHAT exists — the fundamental vocabulary (colors, gradients,
typography, effects, shadows, spacing). Tier 2 (COMPOSITES) defines HOW the UI uses the
primitives — semantic implementations (surfaces, status, forms, components, data-viz,
design-mode). A token lives in exactly one file; colors have a single source of truth.

## The two tiers (tokens/index.css barrel document)

- `tokens/primitives/` — fundamental vocabulary. Each file defines one concern and may only
  reference itself or `colors.css` (the single source of every color). — MUST
  - `colors.css`   → single source of truth for every color (anchors + 50–950 scales)
  - `gradients.css`→ color-to-color transitions (across / same-family tonalities)
  - `typography.css`→ font families, sizes, weights, text roles
  - `effects.css`  → motion (durations, easing)
  - `shadows.css`  → elevation, brand-tinted shadows, z-index scope
  - `spacing.css`  → spacing scale, gaps, containers, grid constants
- `tokens/composites/` — semantic implementations. May reference primitives (downward only) and
  other composites. — MUST
  - `surfaces.css`     → UI surfaces (body/header/footer/aside/card/modal), borders, radii
  - `status.css`       → state roles (success/warning/danger/info/neutral)
  - `forms.css`        → form controls
  - `components/`      → per-component token slots, **ONE FILE PER ELEMENT**
    (`button.css`, `card.css`, `input.css`, `badge.css`, `alert.css`, `empty-state.css`,
    `icon.css`, `table.css`, `modal.css`, `toast.css`, `kpi-card.css` …) + `index.css` barrel
  - `data-viz.css`     → chart/series roles
  - `design-mode.css`  → design-system tooling (FAB, inspector, overlays)
- **Layer rule:** a primitive NEVER references a composite; composites reference downward only.
  A color literal NEVER appears outside `primitives/colors.css` (gate `tools/check-colors.mjs`).
  — MUST

## Color naming (ds-tokens-only flavor)

- Colors live in `primitives/colors.css` as `--ds-color-<categoría>-<uso>[-<tonalidad>]` where
  categoría is `brand` · `design` · `state` · `tooling`. — MUST
- Anchors carry NO suffix; `-500` is the alias of the anchor; steps `50–950` derive from the
  anchor via `color-mix(in oklab, ...)`. — MUST
- Semantic roles, NEVER literal color names in the token name (`primary`, `secondary`, `accent`,
  `contrast`, `neutral` — NOT `blue`, `gray`, `dark`). — MUST
- Gradients are `--ds-gradient-<from>-to-<to>` (+ `-v` vertical), defined in
  `primitives/gradients.css`, referencing only primitives colors. — MUST

## Domain placement / no mixing

- A token that fits more than one domain MUST be placed in the domain that owns its ROLE
  (e.g. a card border radius → surfaces; a focus shadow → effects/shadows). — MUST
- **No domain mixing:** a domain file MUST contain ONLY tokens of its own domain. Brand tokens
  are NEVER mixed with effects tokens; status tokens are NEVER mixed with brand or surfaces
  tokens; each file is self-contained by domain. — MUST
- **Design-mode domain:** the design mode + FAB has its OWN token domain (`composites/design-mode.css`)
  holding `--ds-designmode-*`: FAB surface/accent, inspector strokes, overlay/outline colors,
  design-tooling shadows — NEVER mixed with product/UI domains (brand, status, surfaces). The
  design mode is an authoring tool, not part of the product look & feel. — MUST
- **Component slots:** per-element slot tokens live in `composites/components/<element>.css`
  as `--ds-component-<element>-<slot>` — ONE FILE PER ELEMENT, never a monolithic
  `components.css`. — MUST

## Contrast pairing (avoid light-on-light / dark-on-dark)

- Every surface/background token MUST be paired with the foreground (text/border/icon) tokens
  that are readable on it. A token used as a background (surfaces/status/brand) MUST have its
  paired `*-on-*` / `*-fg` foreground counterpart in the same domain; the pair MUST contrast.
  — MUST

Exceptions are a methodology decision, never a per-token freedom. — MUST

## deterministic

Co-located `deterministic/check-ds-tokens-domain-files.py`: verifies the tokens directory has
the two declared tiers (primitives/ + composites/), the required domain files, no token is
defined twice across files, primitives never reference composites, and every file matches its
combinated prefix. Exit 0 PASS / 1 FAIL.

## probabilistic

Co-located `probabilistic/propose-ds-tokens-domain-files.md`: proposes the rule (a two-tier
domain layout keeps the token set navigable, parametrizable and exportable per concern).

## map

Audited by the `ds-tokens-domain-files` rule gate during architecture → engineering →
functionality.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
