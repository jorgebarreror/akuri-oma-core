# Propuesta de integración — landing

> Generado por `angular-akuri-html-to-page` v1.0.0 · entrada: `/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-specifications/02-technologies/angular/angular-akuri-html-to-page/fixtures/input/landing.html`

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
