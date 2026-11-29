---
file: design-system-remediation-plan.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: DESIGN_SYSTEM_REMEDIATION_PLAN
summary: 1. Todo cambio visual en A3 se hace con design tokens (`var(--ds-*)`); ningún literal ad-hoc en
category: docs
scope: the docs specification
---

# Design System — Plan de Remediación vs frontend-lient-specification-ui.md (UX-PROMPT-001 v1.1)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. Todo cambio visual en A3 se hace con design tokens (`var(--ds-*)`); ningún literal ad-hoc en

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

WRITE INFO: > Document: DS-REMED-001 · Status: PLAN (para aprobación) · Date: 2026-09-05
> Governs: 03-project-specs/frontend/angular (A2) · Target: invesfront/src/app/shared/design (A3)
> Method: Akuri-OMA — A2 declara / A3 construye · Gates deterministas por fase · "declared = built"

## Principios de remediación (— MUST)

1. Todo cambio visual en A3 se hace con design tokens (`var(--ds-*)`); ningún literal ad-hoc en
   componentes/servicios (ds-tokens-only). Si falta un token, se añade a su archivo de dominio
   con contraste pareado (ds-tokens-domain-files) ANTES de usarse (how-to-ds-token).
2. Toda nueva familia de componente se construye por el path canónico:
   tokens (components.css) → how-to-ds-component → export en barrel → showcase → build.
3. Toda familia sin consumidor real entra en `construction-kit.inventory.md` (client-commit /
   standard-set) ANTES de construirse — el override construction-kit cubre planificación
   aprobada; una audiencia sin fila es violación build-on-demand.
4. Los estados operativos (§13) se implementan DENTRO de los componentes existentes (extendiendo
   tokens y variantes de badge/alert/empty/field), nunca como componentes especulativos.
5. Tras cada fase: `npm run build` exit 0 + gates de reglas (build-on-demand, source-layout,
   ds-tokens-*, design-system-consumption) verdes.
6. `src/app/shared/design/docs/frontend-lient-specification-ui.md` es la fuente autoritativa del
   cliente; cualquier decisión divergente se registra como amendment aprobado en A2, nunca en silencio.

---

## Línea base verificada (gaps actuales con evidencia)

| # | Requisito cliente | Estado | Evidencia A3 |
|---|---|---|---|
| G1 | Tipografía Montserrat | ❌ | `fonts/font-faces.css:9-80` usa Inter + Outfit; `tokens/typography.css:9-10` |
| G2 | Body ≥16px | ❌ | `--ds-text-body: 0.9375rem` (15px) `typography.css:27` |
| G3 | Captions ≥14px | ❌ | `--ds-text-caption: 0.75rem` (12px), `--ds-text-small: 0.8125rem` (13px) `typography.css:23,25` |
| G4 | Spacing 8-point estricto | ⚠️ | pasos 2px/6px (`--ds-space-0-5`, `--ds-space-1-5`) `layout.css:8,10` — **sin usos** en A3 (verificable) |
| G5 | Grid desktop 12 columnas | ❌ | no existe token `--ds-grid-*` en `tokens/` |
| G6 | Border radius estándar 10px | ❌ | escala 0/2/4/8/12/16/full `surfaces.css:104-110` |
| G7 | Button Premium (gold) | ❌ | variantes `primary/secondary/brand-outline/ghost/danger` `button.component.ts:3`; tokens accent existen sin consumo `components.css:20-21` |
| G8 | Secondary con brand border | ⚠️ | usa `--ds-border-default` gris `components.css:17`; hay border tokens por uso en shadows.css (post-absorption) |
| G9 | Destructive naming/confirmación | ⚠️ | existe `danger`; sin naming `destructive`, confirmación es screen-level |
| G10 | Estados §13 (17) | ⚠️ | ~6/17 (default/hover/disabled/empty/tone badge); faltan focus/active/selected/loading/partial/warning/general/error+y permisos/locked/awaiting/blocked/offline |
| G11 | Familias §13 (21) | ⚠️ | 6/21 presentes (field, table, chart, toast/alert/badge, modal, kpi-card); 15 ausentes |
| G12 | Accesibilidad WCAG 2.2 AA | ⚠️ | foco/contraste parciales; sin target sizes/ARIA probados |

---

## FASE 0 — Fundamento visual de tokens (cierra G1-G6)

**Objetivo:** alinear la base métrica del DS al §12 del cliente antes de tocar componentes.

### 0.1 Tipografía Montserrat + plantilla mínima (G1, G2, G3)
- Incorporar assets Montserrat self-hosted (OFL) en `fonts/assets/` (Regular 400, Medium 500,
  SemiBold 600, Bold 700; paces obligatorios).
- `fonts/font-faces.css`: reemplazar `Inter` → `Montserrat` para `--ds-font-sans` (body/labels/
  inputs/captions); **decisión a confirmar** si la display queda Outfit o se unifica a Montserrat
  (recomendación: unificar — el cliente exige Montserrat sin excepción display).
- `tokens/typography.css`:
  - `--ds-font-sans` → `"Montserrat", ...` (línea 9).
  - `--ds-text-body: 1rem` (16px) (línea 27) + `--ds-text-input` a 1rem (línea 36 si aplica).
  - `--ds-text-caption: 0.875rem` (14px) (línea 23); `--ds-text-small: 0.875rem` (14px) (línea 25).
  - `--ds-text-label` → 0.875rem (línea 32). Mantener heading scale; revisar heading-5/6 ≥14px.
- `theme.css`: sin cambio (mapea token → utilidad); verificar que `--font-sans` resuelve.
- Showcase typography: actualizar demo a Montserrat + rangos reales.

**Acceptance (0.1):** `<p>` body renderiza 16px; caption 14px; fuente Montserrat en computed;
`rg -i "inter|outfit" fonts/ tokens/` → solo comentarios o Outfit desaprobado.

### 0.2 Grid desktop 12 columnas (G5)
- `tokens/layout.css` (dominio layout — correcto por ds-tokens-domain-files): añadir
  `--ds-grid-columns: 12`, `--ds-grid-gutter: var(--ds-space-6)`, `--ds-grid-margin`,
  `--ds-grid-container-max: var(--ds-container-xl)`, y `--ds-grid-col-thumb-*` (opcional).
- `theme.css` `@theme{}`: exponer `--width-grid-*`/`--spacing-gutter` si Tailwind lo exige.
- `components/layout/ds-container.ts`: si aplica contenedor ancho (max-width con padding), usar
  los tokens; sin mirar la página.

**Acceptance (0.2):** existe `--ds-grid-columns: 12` + gutter; layout demo en showcase muestra
12 columnas consistentes.

### 0.3 Border radius estándar 10px (G6)
- `tokens/surfaces.css` (dominio surfaces): añadir `--ds-radius-standard: 0.625rem` (10px).
- `tokens/components.css` (slots): re-apuntar los slots de superficies primarias al estándar:
  - `--ds-component-button-radius: var(--ds-radius-standard)` (línea 26)
  - `--ds-component-card-radius: var(--ds-radius-standard)` (línea 39)
  - `--ds-component-input-radius: var(--ds-radius-standard)` (línea 50)
  - `--ds-component-alert-radius`, `--empty-radius`, `table`, `modal`, `toast`, `kpi` → estándar.
- `--ds-component-modal-radius` (lg 12px) puede quedarse en 12px si se documenta como excepción
  aprobada (el cliente permite "unless approved").
- `forms.css`: `--ds-form-radius-md` puede seguir definiendo el input dentro del estándar.

**Acceptance (0.3):** botones/cards/inputs = 10px; sin 8px como default en superficies primarias.

### 0.4 Spacing 8-point estricto (G4)
- `layout.css`: eliminar `--ds-space-0-5` (2px) y `--ds-space-1-5` (6px) — **verificado sin usos**.
- Si futura necesidad de micro-paso: añadir `--ds-space-05: 0.25rem` (4px) DOCUMENTADO como
  dense-margin aprobado (no rompe 8pt base: 4px = ½ unidad).

**Acceptance (0.4):** todos los `--ds-space-*` son múltiplos de 8px (o 4px explícito aprobado);
`rg "space-0-5|space-1-5" src/` → 0.

---

## FASE 1 — Jerarquía de botones (cierra G7-G9)

**Objetivo:** la jerarquía §12 del cliente: Primary / Secondary / **Premium(gold)** / Ghost /
Destructive, un dominante por zona.

### 1.1 Variante Premium (gold) (G7)
- `tokens/components.css`: añadir slots `--ds-component-button-premium-bg:
  var(--ds-brand-accent)`, `-on: var(--ds-brand-accent-on)`, `-hover`, `-border`.
- `button.component.ts`: añadir variante `'premium'` consumiendo esos slots; solo gold, resto del
  componente intacto (oro restringido por el propio DS).
- Showcase buttons: demostrar Premium con nota "solo justificado corporativamente".

### 1.2 Secondary con brand border (G8)
- `tokens/components.css:17`: `--ds-component-button-secondary-border` →
  `var(--ds-brand-border-strong)` (teal #084c61) — *decisión*: borde teal (recomendado) vs
  `--ds-brand-border` (oro). Se rechaza gris neutro.

### 1.3 Destructive naming + confirmación (G9)
- `button.component.ts`: añadir `'destructive'` como variante canónica (alias visual de `danger`),
  manteniendo `danger` por compat de badge/tone. Doc: `destructive` requiere confirmación a nivel
  de consumidor (modal/paso) — la confirmación es screen-level, NO del botón.
- Showcase: etiquetar `destructive` + ejemplo de doble confirmación.

**Acceptance (F1):** 5 variantes completas §12; un solo dominante por zona demo;
`destroyed+naming` documentado en showcase; build green.

---

## FASE 2 — Estados §13 (cierra G10)

**Objetivo:** cubrir los 17 estados sobre componentes existentes (sin componentes especulativos).

### 2.1 Tokens de estado operativos (base)
- `status.css`: añadir (con pareja `-on` y superficie soft, en light + dark):
  `--ds-status-locked`, `--ds-status-awaiting`, `--ds-status-blocked`, `--ds-status-offline`
  (+ `-on`, `-surface`, `-surface-on`). Slots en `components.css` para badge/alert si necesario.

### 2.2 Estados por componente (patrón interno, no nuevo bottleneck)
- **focus**: `:focus-visible` universal en button/badge/alert/field/table/chips (token
  `--shadow-focus-ring` ya existe, `theme.css:77`).
- **active/selected**: table row selected + chip/field selected (uso de `--ds-surface-active`).
- **loading-skeleton**: `ds-skeleton` como superficie (PRIMITIVA de estado, nueva — entra al kit
  como `standard-set`/client-commit); alternar con `ds-empty-state` sin crear componentes duplicados.
- **partial**: aviso de "datos parciales" en table/empty/field (tone info + label).
- **warning/error+recovery**: ya en badge/alert; extender `ds-field` warning (hoy solo error/success).
- **permission-restricted / locked / awaiting / blocked / offline**: patrón `ds-empty-state` +
  badge tone nuevo + texto de siguiente acción permitida. Locación en el empty-state existente.

### 2.3 Showcase "System states"
- Nueva página `status`/`states` en showcase demostrando los 17 con el componente real.

**Acceptance (F2):** los 17 estados visibles en showcase sobre componentes existentes;
`--ds-status-locked/-awaiting/-blocked/-offline` con contraste AA; build green.

---

## FASE 3 — Familias §13 ausentes (cierra G11, por prioridad de bloque)

Cada fila: tokens → componente → barrel → showcase → build, con fila en `construction-kit.inventory.md`
(justificación client-commit o standard-set) ANTES de construir.

| Núcleo/bloque | Familia | Prioridad |
|---|---|---|
| Block 01-02 shared | `ds-card`, `ds-drawer`, `ds-heading` (standard-set H1-6), `ds-dropdown`, `ds-search`, `ds-filter` | P0 |
| Block 03 (dashboards/Task Engine) | `ds-calendar` (+ kpi-card ya existe) | P1 |
| Block 06-07 (InvesFlow) | `ds-stepper`, `ds-timeline` | P1 |
| Block 04 + 17 (docs/vault/inspección) | `ds-uploader`, `ds-document-viewer` | P1 |
| Block 01/08 (Property Intelligence) | `ds-property-profile` | P1 |
| Productos 5-6 (Connect/Agent) | `ds-communication-feed`, `ds-approval`, `ds-ai-recommendation` | P2 |
| Genérica list | `ds-list` | P2 |

P0 construye en esta fase; P1 hacia los bloques; P2 solo cuando el bloque lo demande (kit P0/P1
ya declarado). Cada componente: slots en `components.css` (roles semánticos, contrast-paired),
standalone + OnPush, selector `ds-`, tokens only.

**Acceptance (F3):** P0 completo con showcase + consumidor de programa declarado; gate
build-on-demand con `--kit` green; P1/P2 declarados en inventario.

---

## FASE 4 — Accesibilidad WCAG 2.2 AA (cierra G12)

- **Focus visible**: aplicar a todos los componentes interactivos; nunca `outline:none` sin
  reemplazo.
- **Target size ≥44px** para controles (revisar padding existente en tamaño sm; ajustar con
  `--ds-size-*`, sin encoger texto).
- **ARIA/semántica**: modal (focus trap + aria-modal), drawer (dialog), toast (live region),
  table (scope/caption), dropdown (listbox), calendar (grid) — conforme se construyan.
- **Contraste**: verificar tokens visuales contra WCAG AA (texto sobre `--ds-status-*`,
  `--ds-color-*`), documentar resultado por token en `docs/a11y.md`.
- **Keyboard**: navegación completa en modal/table/dropdown; prueba manual por componente en showcase.

**Acceptance (F4):** checklist a11y por componente en `docs/`; sin `outline:none` sin reemplazo;
targets ≥44px; audit de contraste de tokens documentado.

---

## FASE 5 — Verificación y cierre

1. Re-ejecutar gates deterministas de reglas A2: build-on-demand (con `--kit`), source-layout,
   design-system-consumption, ds-tokens-*, stylig-css-tailwind. Todos exit 0.
2. `npm run build` exit 0; `ng serve` + boot probe (ruta showcase).
3. Actualizar A2 cuando aplique: how-to-ds-populate (si el path de población cambió), barrel
   README si se añadieron familias; inventario del kit actualizado con filas P1/P2 consumidas.
4. `rg` de colores literales fuera de `tokens/` (debe dar solo los aprobados de date-party de
   series/design-mode de Fase 0-futuro).
5. Registrar en `docs/frontend-lient-specification-ui.md` fecha de validación y decisiones
   (Montserrat display, secondary teal border, destructive naming).

**Exit criteria final:** todo ítem G1-G12 cerrado o con excepción documentada aprobada; DS
alcanza "congelable" para Block 01.

---

## Decisiones requeridas (BLoqueo antes de Fase 0)

| # | Decisión | Opción recomendada |
|---|---|---|
| D1 | Montserrat ¿también display (sustituir Outfit)? | Sí, unificar a Montserrat (requisito §12 sin excepción display) |
| D2 | Secondary border: teal `--ds-brand-border-strong` vs oro `--ds-brand-border` | Teal (oro reservado a Premium/inteligencia) |
| D3 | Variante `destructive`: renombrar `danger` o coexistir | Coexistir: `destructive` canónico + `danger` compat |
| D4 | Radius modal 12px: excepción aprobada | Ok excepción documentada |
| D5 | Estado offline: token + patrón en empty-state | Ok |
| D6 | `ds-skeleton` entra al kit como standard-set | Ok (loading es obligatorio §13) |

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
