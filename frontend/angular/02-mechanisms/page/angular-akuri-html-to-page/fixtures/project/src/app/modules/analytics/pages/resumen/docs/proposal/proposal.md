---
file: proposal.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: PROPOSAL
summary: >-
  - Página: **Resumen** (`app-resumen`)
category: proposal
scope: the proposal specification
---

# Propuesta de integración — resumen

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - Página: **Resumen** (`app-resumen`)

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

WRITE INFO: > Generado por `angular-akuri-html-to-page` v1.0.0 · entrada: `/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-specifications/02-technologies/angular/angular-akuri-html-to-page/fixtures/input/dashboard.html`

## 1. Resumen

- Página: **Resumen** (`app-resumen`)
- Ruta: `/main-layout/analytics/resumen` · layout: `main-layout`
- Origen de data: **mock** (mock local conmutable a api-sdk en `business/data`)
- Design system: `/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-specifications/02-technologies/angular/design-system`
- api-sdk: `/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-specifications/02-technologies/angular/design-system/design/showcase/pages/buttons/business/data/buttons.data.service.ts`
- Secciones detectadas: 5

## 2. Mapa HTML → Akuri-OMA

| Sección | Tag origen | Título | Componentes DS | Modelo |
|---|---|---|---|---|
| `barra` | `<header>` | Resumen analítico | ds-container | — |
| `kpis` | `<section>` | Indicadores de hoy | ds-container, ds-surface | resumen |
| `clientes` | `<section>` | Top clientes | ds-container, ds-table, ds-surface | resumen |
| `acciones` | `<section>` | Acciones | ds-container, ds-button | — |
| `pie` | `<footer>` | — | ds-container | — |

## 3. Anatomía de salida

```
resumen/
  resumen.page.ts                          orquestador (OnPush, providers, pageMetadata)
  integrators/resumen.universal.integrator.ts
  sections/resumen-<id>.section.ts (+ index.ts)
  business/state/resumen.state.service.ts
  business/data/resumen.data.service.ts    mock ⇄ api-sdk
  business/models/resumen.model.ts
  i18n/{es,en}.json
  docs/{info,proposal,originals,audits,reports}/
```

## 4. Data

- Modelos: `resumen`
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
