# Propuesta de integración — resumen

> Generado por `angular-akuri-html-to-page` v1.0.0 · entrada: `/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-specifications/02-technologies/angular/angular-akuri-html-to-page/fixtures/input/dashboard.html`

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
