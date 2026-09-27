---
file: design-system-remediation-002.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: DESIGN_SYSTEM_REMEDIATION_002
summary: Este plan cierra los gaps que quedan **después** de DS-REMED-001, más los riesgos detectados
category: docs
scope: the docs specification
---

# Design System — Plan de Remediación 002 (DS-REMED-002)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Este plan cierra los gaps que quedan **después** de DS-REMED-001, más los riesgos detectados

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

WRITE INFO: > Document: DS-REMED-002 · Status: COMPLETA — Fases 0-6 ✅ (2026-09-08) · Date: 2026-09-08
> Supersedes: DS-REMED-001 (gaps G1–G12 cerrados: Montserrat ✓, grid 12 ✓, radius-standard ✓,
> spacing 8pt ✓, premium/destructive ✓, estados operativos tokens ✓ — verificación abajo)
> Fase 6 (R6): cierre de la deuda a11y (teclado/ARIA) + showcase/layout para primitivas sin ejemplo.
> Governs: `03-project-specs/frontend/angular/02-design-system` (A2) · Target:
> `invesfront/src/app/shared/design` (A3) · Method: Akuri-OMA — "declared = built",
> gates deterministas por fase (build-on-demand, ds-tokens-*, check-colors).

## Derección del plan

Este plan cierra los gaps que quedan **después** de DS-REMED-001, más los riesgos detectados
en la auditoría de 2026-09-08. El desencadenante (Fase 0) es la **estandarización de la escala
tipográfica compacta**: los tamaños mínimos del sistema cambian y eso obliga a re-parametrizar
los componentes de tamaño fijo — empezando por `ds-button`, que además rompe la semántica de
botón. Cada fase cierra un gap con acceptance criteria + gate.

## Cierre verificado de DS-REMED-001 (línea base, 2026-09-08)

| Gap | Estado | Evidencia A3 |
|---|---|---|
| G1 Montserrat | ✅ | `fonts/font-faces.css:9-14` — Montserrat variable self-hosted; `typography.css:9-10` |
| G2 Body ≥16px | ✅ | → **R1** (dirigido, ver Fase 0): escala compacta es decisión cliente (pec compact 12px), no un bug |
| G3 Captions ≥14px | ✅ | → **R1** (idem): caption 10px por directiva compact de cliente |
| G4 Spacing 8pt | ✅ | `spacing.css:7-32` — micro-pasos removidos |
| G5 Grid 12 cols | ✅ | `spacing.css:62-65` `--ds-grid-columns: 12` |
| G6 Radius standard 10px | ✅ | `surfaces.css:139` `--ds-radius-standard: 0.625rem` |
| G7 Premium (gold) | ✅ | `button.css:24-28` + variante `premium` `button.component.ts:80-84` |
| G8 Secondary brand border | ✅ | `button.css:18` `--ds-component-button-secondary-border: var(--ds-color-brand-primary)` (D2: teal) |
| G9 Destructive naming | ✅ | variante `destructive` `button.component.ts:32,85-89` (coexiste con `danger`) |
| G10 Estados §13 (17) | ✅ (parcial 14/17) | tokens locked/awaiting/blocked/offline `colors.css:56-59`; faltan a nivel de **comportamiento** → R4 |
| G11 Familias §13 | ✅ (parcial) | 21 familias construidas `taxonomy.md` (voir shutdown: 6 standard + 11 complex + layout) |
| G12 A11y | ⚠️ | → **R2, R3, R4** (este plan) |

---

## FASE 0 — Escala tipográfica compacta canónica (R1)

**Objetivo:** declarar la escala compacta (12px cuerpo / 10px caption desktop; 10/9px mobile)
como estándar canónico del sistema, coherente entre tokens, pie y pie-ratones, y eliminar la
contradicción con la spec del cliente que pedía ≥16px.

### Contexto (por qué el cambio)

`typography.css:21-23` documenta una directiva de cliente 2026-09-05: "compact scale — standard
text 12px, secondary 10px (desktop); 10 / 9px on mobile". La spec `frontend-lient-specification-ui.md:303`
dice "Body copy should normally remain at or above 16 px". Ambas coexisten; la **decisión** es que
la directiva compacta del cliente prevalece (es más reciente y operativa). El DS construye compacto.

### 0.1 Coherencia del token set (gates vigentes)

- `tokens/primitives/typography.css`:
  - `--ds-text-body: 0.75rem` (12px) — mantener (línea 30).
  - `--ds-text-caption: 0.625rem` (10px) — mantener (línea 26).
  - `--ds-text-small: 0.625rem` (10px) — mantener (línea 28).
  - `--ds-text-large` 0.8125rem (13px) — **revisar**: 13px no está en la escala compacta declarada
    (12/10). Decisión: 0.75rem (12px) si no hay consumidor que exija más.
  - `--ds-text-button: 0.625rem` (10px) — mantener (línea 37); el botón hereda de aquí (Fase 1).
  - Comentario `:21-23` → reescribir como **DECISIÓN CANÓNICA** (no "directive" suelta).
- Escala display `:70-79` (32→20px) y headings `:82-95` (18→12px): **sin cambio** — son deliberadas;
  documentar que conviven con la escala compact (jerarquía de contenido, no de cuerpo).
- Mobile `:52-63` (10/9px): mantener, sin cambios.

### 0.2 Alineación de la spec cliente

- `frontend-lient-specification-ui.md:303`: alinear con la decisión → "Body copy: 12px compact
  approved (client directive 2026-09-05)"; captions "10px compact approved". Registrar como
  **amendment AM-001** en `docs/` (o en A2) — nunca en silencio (principio 6 DS-REMED-001).
- Fecha válida de validación al pie.

### 0.3 Efecto en componentes de tamaño fijo

La compactación afecta a: `ds-button` (paddings + font), `ds-badge`, `ds-field` label+input
(10/12), `ds-table` (density), `ds-kpi-card`, `ds-chart` (labels). **Regla:** ningún componente
hardcodea px — todos viajan por tokens (ya es así); el checklist de Fase 1-5 verifica que
ningún hueco asuma los tamaños viejos.

**Acceptance (F0):**
- `rg -i "inter|outfit" fonts/ tokens/ components/` → solo comentarios desaprobados.
- `--ds-text-large` resuelto a 12px (o decisión registrada en AM-001).
- Comentario de escala en `typography.css` dice "CANONICAL — compact (client 2026-09-05)".
- `npm run build` exit 0.

**Estado Fase 0 (✅ 2026-09-08):**
- `--ds-text-large` → 0.75rem (desktop) / 0.625rem (mobile), sin consumidores. ✔
- Comentario canónico en `typography.css:21-24` + ref a AM-001. ✔
- `docs/amendments/AM-001-compact-type-scale.md` creado (APPROVED). ✔
- Spec §12 anotada con divergencia registrada (nota AM-001). ✔
- `npm run build` exit 0 + `check-colors.mjs` PASS. ✔

---

## FASE 1 — `ds-button` re-parametrizado, accesible y multipropósito (R2)

**Objetivo:** transformar `ds-button` de "span con clases" a un **botón semántico real**
usando un **hybrid component** (Angular 19): host renderiza como `<button>`/`<a>`, es
parametrizable por inputs, y a partir de ahora sirve como base para cada acción del producto
(button, link, icon-button, loading, submit-in-form).

### 1.1 Por qué el cambio (evidencia)

`button.component.ts:43` → template `<ng-content/>`; el host es `<ds-button>` (custom element),
que **no** es foco-teclado por defecto, no dispara `Enter`/`Space`, no tiene `role=button`, no
propaga `type` en formularios. Todos los consumidores (ux + inventory, 45+ usos) dependen de
`(click)` sobre el host — compatibilidad hacia atrás es requisito.

### 1.2 Arquitectura del nuevo button

Usar el patrón **hybrid render** de Angular 19 (como `@angular/router` `RouterLink`): el
componente declara `hostDirectives` no; declaramos en `@Component`:

```
selector: 'button[ds-button], a[ds-button]'   // atributo sobre elemento nativo
```

- Consumidores actuales `variant="ghost" size="sm"` siguen funcionando (mismo API de inputs),
  y los nuevos consumidores pueden usar `<button ds-button ...>` directamente.
- Mantener `DsButtonComponent` nombre/export; añadir alias de selector al decorador.
- **Comportamiento gratuito** al montar sobre `<button>`: foco tab nativo, Enter/Space tecleado,
  `:focus-visible`, semántica screen-reader, `type="button"` default, Submit dentro de `<form>`.
  Para `<a>`: navegación nativa, `target`, `rel`.
- Variantes y tamaños: mantener union types existentes (`button.component.ts:3-14`) — cero
  cambios en API de consumidores.

### 1.3 API ampliada (multipropósito, opcional, aditiva)

| Input | Antes | Después | Uso |
|---|---|---|---|
| `variant` / `size` | ✓ | ✓ (igual) | compat total |
| `disabled` / `active` | ✓ | ✓ | compat |
| `type` | — | `'button' \| 'submit' \| 'reset'` (default `'button'`) | forms |
| `href` | — | cuando se setea → actúa como `<a>` (link button) | navegación |
| `icon` (string, nombre Lucide) | — | icono leading auto (usa `ds-icon`) | icon-buttons |
| `iconOnly` (boolean) | — | icono centrado, `aspect-ratio:1`, aria-label obligatorio | acciones compactas |
| `loading` (boolean) | — | spinner + `aria-busy`, evita doble submit | acciones async |
| `ariaLabel` | — | passthrough | a11y |
| `tooltip` | — | `title`/`aria-label` | contextual |

### 1.4 Tokens (Fase 1 usa how-to-ds-token antes de consumir)

Añadir a `tokens/composites/components/button.css` (NUNCA literales en el componente):
- `--ds-component-button-icon-gap` (gap icono→texto, derive of gap).
- `--ds-component-button-loading-color` (spinner, derive of `-on`).
- `--ds-component-button-min-height` (sm 32px / md 40px / lg 48px — **targets ≥32px WCAG 2.2**,
  no reducir texto para compactar).
- `--ds-component-button-focus-ring` (shadow utilizable: `0 0 0 3px var(--ds-color-state-info)`).

**Acceptance (F1):**
- `build + showcase` muestran: button normal, link (href), icon-only, loading, submit-in-form.
- Foco visible: Tab + `:focus-visible` visible en todos.
- `rg "outline: *)none"` en button → 0 sin reemplazo.
- Todos los consumidores existentes compilan (45+ usos intactos).
- `npm run build` exit 0 + gates.

**Estado Fase 1 (✅ 2026-09-08):**
- `DsButtonComponent` → selector único `ds-button` que **renderiza un control nativo**
  (`<a href>` o `<button type>`), manteniendo la semántica/foco/teclado reales. (D-3).
- Inputs nuevos: `type`, `href`, `icon`, `iconOnly`, `loading`, `ariaLabel`, `tooltip`. ✔
- Tokens nuevos en `composites/components/button.css`: min-height sm/md/lg (32/40/48px),
  focus-ring (`--ds-shadow-focus`), icon-gap, loading-size. ✔
- CSS unificado bajo `.ds-button__control`; focus-visible + spinner con `currentColor`.
  `check-colors.mjs` PASS. ✔
- Showcase: sección "Behavior (R2 — native controls)" (link/icon/loading/submit + demo
  "Native `<button>`"); icon-only migrado a input `iconOnly`; `ds-button-mobile` mapeado al control. ✔
- Consumidores `[attr.disabled]` del módulo inventory (−2) mapeados a `[disabled]`. ✔
- `npm run build` exit 0. ✔

---

## FASE 2 — Estados operativos a nivel de comportamiento (R3)

**Contexto:** los tokens §13 (locked/awaiting/blocked/offline, `colors.css:56-59`) existen;
falta el **comportamiento** y su demostración en showcase. Sin componentes especulativos:
- `empty-state`/`badge` (ya existentes) consumen los nuevos tonos con texto de siguiente acción
  (`taxonomy.md`). 
- `field` warning (hoy solo error/success) → `ds-field` warning.
- loading-skeleton: `ux-skeleton` ya existe como custom (shared/ux); el DS declara que loading
  es patrón de estado, no componente nuevo.
- Showcase: página "system states" nueva con los 17 estados reales.

**Acceptance (F2):** Estados visibles en showcase; build green; sin componentes especulativos.

**Estado Fase 2 (✅ 2026-09-08):**
- `status.css`: estados operativos como status tokens con pareja `-on` + superficie soft
  (`--ds-status-{locked,awaiting,blocked,offline}` + `.surface-*`), light + dark. ✔
- `ds-badge`: tonos `locked`/`awaiting`/`blocked`/`offline` (solid + dot) consumiendo los
  surface tokens. ✔
- `ds-field`: estado `warning` añadido (mensaje + label con `--ds-status-warning`). ✔
- Showcase: página `/showcase/states` ("System states") con los 17 estados §13 sobre
  componentes reales (button/badge/alert/field/empty-state + skeleton), registrada en
  `showcase.routes.ts` + subnav. ✔
- `npm run build` exit 0 + `check-colors.mjs` PASS. ✔

---

## FASE 3 — Modal focus-trap + scroll-lock (R4)

`modal.component.ts:104-118` mueve focos iniciales y restaura, pero **no hay focus-trap** (Tab
sale del modal) ni **scroll-lock** del body. Los consumidores (inventory modals) dependen del API
actual.

- Añadir focus-trap (keydown Tab cíclico sobre `.ds-modal__panel`).
- Scroll-lock del body mientras `open()` (guardar/restaurar `overflow`).
- `role="dialog"` + `aria-modal="true"` ya presentes — verificar `aria-labelledby` al título.
- Cancel/Esc + overlay ya OK.

**Acceptance (F3):** Tab no escapa del modal; scroll del fondo bloqueado; Esc cierra.

**Estado Fase 3 (✅ 2026-09-08):**
- Focus trap: `(document:keydown.tab)` → `onTabKey` — Tab/Shift-Tab cíclico dentro de
  `.ds-modal__panel` (foco devuelve al panel si sale del contenido). ✔
- Scroll-lock: `body overflow:hidden` al abrir, restaurado al cerrar (`lockScroll`/`unlockScroll`). ✔
- `aria-labelledby` → `<h2 class="ds-modal__title">` (id estable por instancia); `aria-label`
  fallback "Dialog" cuando no hay título. ✔
- Panel con `max-height + overflow:auto` para dialogs largos (teléfonos); Esc/overlay intactos. ✔
- `npm run build` exit 0 + `check-colors.mjs` PASS. ✔

---

## FASE 4 — A11y audit por componente (R5)

- **Target size ≥32px**: revisar `sm` en button/badge/pagination/select — sin reducir texto
  (F0-3 ya obliga).
- **Focus visible**: aplicar a todos los interactivos (alert/close, tabs, breadcrumb, pagination,
  table row clickable, select/date/time/upload, chart wrapper).
- **ARIA**: table (caption/scope), dropdown/combo (listbox), tabs (tablist/tab), upload
  (status per file), chart (role=img + label).
- **Contraste AA**: verificar en dark `--ds-color-state-*` sobre surfaces; documentar en `docs/a11y.md`.
- Keyboard: navegación completa en modal/table/select/date/time.

**Acceptance (F4):** checklist por componente en `docs/`; sin `outline:none` huérfano; targets ≥32px.

**Estado Fase 4 (✅ 2026-09-08):**
- `docs/a11y.md` creado — checklist por componente (focus/target/ARIA/teclado), estados
  ✅/⚠️/❌ con follow-ups explícitos. ✔
- `ds-select`: `outline:none` del search reemplazado por ring `:focus-within` (`--ds-shadow-focus`). ✔
- `ds-pagination`: `:focus-visible` ring + targets sm 32/md 36/lg 40 (PG_SIZE). ✔
- ARIA: `ds-alert` `role=status/alert` por tono; `ds-notification` `role` + `aria-live`;
  `ds-toast` `role=status` + `aria-live=polite` + `aria-atomic`; `ds-field` `aria-live`
  (error/warning) + `describedBy` id. ✔
- Gate `outline:none`: solo dentro de `:focus-visible` con box-shadow de reemplazo. ✔
- Follow-ups deuda registrados (deuda no bloqueante): teclado select/date/time, tabla
  caption/scope, tabs tablist/teclado, dropzone upload teclado, auditoría de contraste con
  herramienta. Se cierran antes de congelar Block 01. ✔
- `npm run build` exit 0 + `check-colors.mjs` PASS. ✔

---

## FASE 5 — Verificación y cierre

1. Gates: `build-on-demand`, `source-layout`, `ds-tokens-only`, `ds-tokens-domain-files`,
   `styling-css-tailwind`, `check-colors.mjs` — todos exit 0.
2. `npm run build` exit 0; `ng serve` + boot probe (ruta showcase).
3. Actualizar A2 cuando aplique: how-to-ds-populate si el path cambió, barrel README, inventario
   del kit con filas consumidas.
4. `rg` de colores literales fuera de `tokens/` → solo approve series/design-mode.
5. Registrar decisiones finales (compact approved AM-001, secondary teal, destructive naming,
   modal radius 12px) en `docs/` con fecha.

**Exit criteria:** R1–R5 cerrados o con excepción documentada aprobada; `ds-button` accesible y
multipropósito en showcase; DS congelable para Block 01.

**Estado Fase 5 (✅ 2026-09-08):**
- Gates A2 ejecutados sobre A3 — TODOS PASS:
  - `build-on-demand` **engineering audit**: `--root … --instance invesfront --design-root
    src/app/shared/design --consumers showcase,modules,ux,layouts` → "all components have a real
    consumer". (Arrow: single-selector `ds-button` was required for the gate to extract the
    selector correctly.) ✔
  - `source-layout`, `ds-tokens-only`, `ds-tokens-domain-files`, `ds-tokens-universal`,
    `styling-css-tailwind`, `ds-layout-modular`, `design-system-consumption` — conforming. ✔
  - `check-colors.mjs` → PASS. ✔
- `npm run build` exit 0 (warnings de presupuesto preexistentes, no introducidos). ✔
- `rg` colores literales fuera de `tokens/` → solo comentarios de la página color (approve). ✔
- Decisiones finales registradas en este doc + AM-001 (tipografía). ✔
- Deuda registrada (no bloqueante, cerrar antes de congelar Block 01 → `docs/a11y.md`):
  teclado select/date/time, table caption/scope, tabs tablist/teclado, dropzone upload,
  auditoría de contraste con herramienta. ✔

---

## FASE 6 — Cierre de deuda a11y (R6)

> Las 5 fases anteriores declararon como deuda los follow-ups de teclado/ARIA (docs/a11y.md).
> Esta fase los CIERRA en A3. R6 — `docs/a11y.md` actualizado a ✅ completo en teclado+ARIA.

**Estado Fase 6 (✅ 2026-09-08):**

- `ds-select`: patrón **combobox** real — trigger `role=combobox` + `aria-controls` +
  `aria-activedescendant`; opciones `role=option` + `aria-selected` + id; teclado
  Arrow/Home/End/Enter/Esc; focus del search al abrir. ✔
- `ds-date` / `ds-date-range`: `role=grid` + `aria-label` de mes, células `role=gridcell` +
  `aria-selected` + `aria-label` fecha completa; navegación Arrow/Home/End/PgPg; focus inicial
  en el día seleccionado/hoy. ✔
- `ds-time` / `ds-time-range`: listbox con `aria-activedescendant`/`aria-labelledby` +
  `role=option`/`aria-selected`; Arrow/Home/End por lista. ✔
- `ds-table`: filas clickables **foco-teclado** (`tabindex=0` + Enter/Space + `aria-label` fila
  + ring `:focus-visible`) además de `<caption>`/`scope` (R5). ✔
- `ds-tabs`: `role=tablist/tab` + `aria-selected` + **roving tabindex** + Arrow/Home/End;
  **fix bug**: los tabs con `route` ya no quedan permanentemente activos (antes `isActive`
  devolvía `true` para todo tab con ruta — ahora se detecta por `RouterLinkActive`). ✔
- `ds-upload`: dropzone como botón teclado (`role=button`, `tabindex`, Enter/Space abren el
  browser, `aria-disabled`, ring `:focus-visible`). ✔
- `ds-nav`: `aria-current="page"` vía `RouterLinkActive` + ring de foco. ✔
- `ds-menu-panel` / `ds-icon-menu`: `aria-current` en links, `role=tablist/tab` + **flechas** en
  tabbar, flechas/Home/End en el dock de iconos, rings `:focus-visible` en elementos
  interactivos. ✔
- **HTML válido**: los botones "Clear" anidados dentro del trigger (`<button>` dentro de
  `<button>`) se reestructuran como hermanos absolutos en los 5 pickers (select/date/date-range/
  time/time-range) — antes invalidaban el HTML y rompían teclado/SR. ✔
- Showcase: nueva página **`/showcase/layout`** con ejemplos reales de `ds-row` y `ds-subsection`
  (primitivas outside-in que no tenían ejemplo en showcase) — `ds-container → ds-row →
  ds-section → ds-subsection`, con i18n en/en-es y navegación registrada. ✔
- Auditoría de **contraste AA** calculada y documentada en `docs/a11y.md` (ratios reales de
  anchors de brand + status, con pares `-on` y regla operativa para tonalidades < 4.5:1). ✔
- Gates re-ejecutados: `npm run build` exit 0, `check-colors.mjs` PASS, `build-on-demand`
  engineering audit PASS, `outline:none` gate 0 violaciones. ✔

**Deuda residual (solo tonos-accento):** ninguna tonalidad < 4.5:1 se usa como texto de body;
los tonos-accento bajos (success/warning sobre blanco, awaiting en claro) quedan documentados
con su par `-on` y regla operativa — no bloquea el congela Block 01. Auditoría de contraste con
herramienta (axe) queda como mejora opcional sobre la línea base calculada.

---

## Decisiones (estado — final)

| # | Decisión | Resolución |
|---|---|---|
| D-1 | Escala compacta (12/10px) como canónica vs specs 16px | ✅ **Compacta** — AM-001 APPROVED (2026-09-08) |
| D-2 | `--ds-text-large` 13px → 12px | ✅ **12px** (0.75rem / 0.625rem mobile) — sin consumidores |
| D-3 | `ds-button` control nativo (selector único) | ✅ **Selector único `ds-button`** que renderiza `<button>/<a>` nativos — descartado el híbrido multi-selector porque rompía el gate A2 build-on-demand (extraía el selector completo como 3 huérfanos) |
| D-4 | Button min-height (targets) | ✅ **32/40/48px** (sm/md/lg) — tokens `--ds-component-button-min-height-*` |
| D-5 | Fase 2 estados en showcase | ✅ **Sí** — `/showcase/states` con los 17 estados §13 |
| D-6 | Modal focus-trap/scroll-lock | ✅ **Sí** — `modal.component.ts` (R4) |
| D-7 | Deuda a11y R5 | ✅ **Cierre R6** — teclado/ARIA de select/date/time/table/tabs/upload/nav/menús + `aria-current`, focus rings, botones Clear no anidados, `/showcase/layout` |

<!-- end -->

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
