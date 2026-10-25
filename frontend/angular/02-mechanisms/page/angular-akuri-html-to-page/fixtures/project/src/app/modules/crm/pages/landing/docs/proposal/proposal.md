---
file: proposal.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: PROPOSAL
summary: >-
  - Página: **Landing** (`app-landing`)
category: proposal
scope: the proposal specification
---

# Propuesta de integración — landing

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - Página: **Landing** (`app-landing`)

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

WRITE INFO: > Generado por `angular-akuri-html-to-page` v1.0.0 · entrada: `/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-specifications/02-technologies/angular/angular-akuri-html-to-page/fixtures/input/landing.html`

## 1. Resumen

- Página: **Landing** (`app-landing`)
- Ruta: `/main-layout/crm/landing` · layout: `main-layout`
- Origen de data: **mock** (mock local conmutable a api-sdk en `business/data`)
- Design system: `/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-specifications/02-technologies/angular/design-system`
- api-sdk: `/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-specifications/02-technologies/angular/design-system/design/showcase/pages/buttons/business/data/buttons.data.service.ts`
- Secciones detectadas: 6

## 2. Mapa HTML → Akuri-OMA

| Sección | Tag origen | Título | Componentes DS | Modelo |
|---|---|---|---|---|
| `top` | `<header>` | Panel de clientes | ds-container | — |
| `hero` | `<section>` | Todo tu pipeline en un panel | ds-container, ds-button | — |
| `features` | `<section>` | Capacidades | ds-container, ds-surface | landing |
| `plans` | `<section>` | Planes | ds-container, ds-table, ds-surface | landing |
| `contact` | `<section>` | Habla con ventas | ds-container, ds-button, ds-form-field, ds-input | — |
| `footer` | `<footer>` | — | ds-container | — |

## 3. Anatomía de salida

```
landing/
  landing.page.ts                          orquestador (OnPush, providers, pageMetadata)
  integrators/landing.universal.integrator.ts
  sections/landing-<id>.section.ts (+ index.ts)
  business/state/landing.state.service.ts
  business/data/landing.data.service.ts    mock ⇄ api-sdk
  business/models/landing.model.ts
  i18n/{es,en}.json
  docs/{info,proposal,originals,audits,reports}/
```

## 4. Data

- Modelos: `landing`
- El data service expone `useMock = true`; al pasar a `false` llama al api-sdk.

## 5. Avisos

- Sin CSS de entrada: los estilos se resuelven solo con el design system.

## 6. Verificación

- Gate: `angular-akuri-oma-page` ÁREA A (structure) + ÁREA B (design), 0 FAIL / 0 WARN.
- El plan es el contrato: `docs/proposal/integration.plan.json`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
