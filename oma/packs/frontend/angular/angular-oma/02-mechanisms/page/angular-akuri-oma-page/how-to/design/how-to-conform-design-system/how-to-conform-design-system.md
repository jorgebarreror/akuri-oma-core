---
file: how-to-conform-design-system.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_CONFORM_DESIGN_SYSTEM
summary: >-
  en: Canonical recipe to make a page/section conform to the design system (ÅREA
---

# How-to: conform to the design system

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Canonical recipe to make a page/section conform to the design system (ÅREA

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

WRITE INFO: en: Canonical recipe to make a page/section conform to the design system (ÅREA
B). The contract is data-driven from `tools/03-audit-design/ds.contract.json`;
the checks read it and pass/fail accordingly. This how-to explains what the
checks enforce, so the builder output is green by construction.

| es: Receta canónica para conformar una página/sección al design system (ÁREA
B). El contrato vive en ds.contract.json y los checks lo leen.

## Context

en: Design contract sources:

- `tools/03-audit-design/ds.contract.json` — tokens, catalog, chains, exclusions.
- Allowed semantic tokens: `--ds-*`, `--color-*`. Legacy `--oma-*` are FORBIDDEN.
- Raw colors are FORBIDDEN except `#FFFFFF #000000 transparent currentColor inherit`.
- Raw patterns `rgb(`, `rgba(`, `hsl(`, `oklch(` are never allowed in styles.

es: El contrato declara tokens permitidos (--ds-* / --color-*), catálogo de
componentes ds-*, exenciones de color y la requiredChain de contenedores.

## How

en: Objective: sections/pages that pass check-semantic-tokens / component-usage
/ icons / no-hardcode / dark-mode / layout-contract out of the box.

| es: Objetivo: secciones que pasan los checks de ÁREA B por construcción.

- ### CHAPTER / STEPS

#### STEP D1 — Use only design tokens

en: In every component style (inline or .scss): `background: var(--ds-surface)`,
interpolated color values OPACITY via `color-mix(in oklab, var(--color-*) 50%, transparent)`.
Never hardcode hex/rgb.

es: Usar solo variables --ds-*/--color-*; opacidades mediante color-mix().

#### STEP D2 — Use only the ds-* catalog

en: Semantic elements only from the catalog (ds-container, ds-surface, ds-header,
ds-page-title, ds-button-icon, ds-button-label, ds-tooltip, ...).
`<main>/<section>/<aside>/<article>` are allowed ONLY inside the `[role=body]`
container chain and must carry the required ancestor tokens.

es: Elementos semánticos solo del catálogo ds-* y dentro de la cadena
ds-container(role=page)→(role=body).

#### STEP D3 — Icons through the sanctioned channels

en: Icons only via `lucide`, `ds-icon`, or `OmaIcon`. Never raw inline `<svg>`
or icon font glyphs.

es: Iconos solo por lucide/ds-icon/OmaIcon.

#### STEP D4 — No hardcoded values

en: No magic px/strings in templates where a semantic token/section owns the
value; sizes/spacing through the token scale.

es: Nada de valores mágicos; espaciados/tamaños por la escala de tokens.

#### STEP D5 — Dark mode hook

en: Use `:host-context([data-theme-mode="dark"])` + `color-mix()` for dark
tunings. Never new raw dark palettes.

es: Dark mode vía el hook :host-context + color-mix().

#### STEP D6 — Layout contract

en: The universal integrator root is `ds-container role="page"` wrapping one
`ds-container role="body"` (the only mandatory container). Only the layout
renders `<router-outlet>`.

es: La cadena role=page→role=body es el único contenedor obligatorio.

## Definition of done

- CHECK `check-semantic-tokens` PASS.
- CHECK `check-component-usage` PASS.
- CHECK `check-icons` PASS.
- CHECK `check-no-hardcode` PASS.
- CHECK `check-dark-mode` PASS.
- CHECK `check-layout-contract` PASS.

## Finished

| es: finished — página/sección conforme al design system (ÁREA B).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
