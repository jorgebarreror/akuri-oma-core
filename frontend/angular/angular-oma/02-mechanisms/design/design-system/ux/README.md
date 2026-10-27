---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  La capa UX (`shared/ux`) contiene componentes **de aplicación**: piezas reutilizables
---

# UX Layer — componentes de aplicación (estándar)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: La capa UX (`shared/ux`) contiene componentes **de aplicación**: piezas reutilizables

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

WRITE INFO: > Document: DS-UX-STD-001 · Status: ACTIVE · Date: 2026-09-20 (amended: bloques funcionales + adopted consolidados)
> Governs: `invesfront/src/app/shared/ux` (A3)
> Capa: UX = sobre `shared/design` (ds-*), debajo de los módulos. NUNCA al revés.

## Qué es la capa UX

La capa UX (`shared/ux`) contiene componentes **de aplicación**: piezas reutilizables
que compone 1+ componentes del design system (`ds-*`) con vocabulario de negocio
(real estate, flujos, listados). Viven aquí porque ningún módulo individual debería
reconstruirlas, pero no son "design system": dependen del DS, no al revés.

## Invariantes (MUST)

1. **Dirección única**: `shared/ux` importa de `shared/design`, tokens `--ds-*` y
   `ds-*` components. NUNCA al revés (un `ds-*` no importa de ux). — MUST
2. **Selector `ux-<name>`**: prefijo propio para separar de los `ds-*` universales. — MUST
3. **Standalone + OnPush**, API de signals (`input()/output()`), sin state services
   propios (el módulo los provee). — MUST
4. **Tokens-only**: estilos con `var(--ds-*)` + utilidades Tailwind que resuelven a
   tokens. **Prohibido** colores hardcodeados, espaciados fuera de escala, o iconos
   no-Lucide. El gate `tools/check-colors.mjs` se aplica igual que a `components/`. — MUST
5. **Sin DTOs de negocio**: reciben tipos de dominio definidos en el propio archivo
   de tipos del componente (o interfaz de la capa), nunca el modelo de una feature.
   El consumidor mapea su DTO al tipo del componente. — MUST
6. **Iconos**: usar `ds-icon` con el registro Lucide curado. Prohibido SVG inline
   fuera de `ds-icon` y cualquier `fa-*` (FontAwesome). — MUST
7. **Barrel único**: `shared/ux/index.ts` exporta todos los componentes. — MUST
8. **Con consumidor**: un componente ux se crea con su caso de uso declarado
   (feature/module que lo consume). Sin consumidor = no se construye (build-on-demand). — MUST

## Estructura

Agrupada por **bloques funcionales** (mismo vocabulario que `design/components`):

```
src/app/shared/ux/
  index.ts              ← barrel único
  layout/               ← estructura de página: header, page-title, side-box, section-outlet,
  │                        card, dashboard-layout/service, dashboard-shell, ds-page-group-nav, panels (ds-panel-*)
  actions/              ← crud-actions, dashboard-actions, list-actions, quick-actions
  forms/                ← filter-bar, toggle, ds-toggle (adopted)
  feedback/             ← page-banner, alert-panel, ds-error-banner, ds-notification-banner (adopted)
  display/              ← property-card, skeleton, kpi-grid, chart-card, recent-list, data-table-card,
  │                        agenda-list, pipeline-list, progress-item, activity-timeline,
  │                        ds-status-badge, ds-donut-chart, ds-bar-chart (adopted)
  dashboard/            ← dashboard-designer, ds-dashboard-designer-sidebox (adopted)
  <name>/
    <name>.component.ts   # standalone + OnPush, selector ux-<name>
    <name>.types.ts       # tipos de dominio del componente (si aplica)
```

> **Adopted**: los componentes `ds-*` migrados de la capa OMA viven consolidados aquí
> (consolidación 2026-09-20), agrupados por función. Conservan el prefijo `ds-` por
> compatibilidad y se re-exportan desde `@shared` y `@shared/ux`. `shared/components`
> (destino previo) desapareció; `ds-action-overflow` se eliminó por falta de uso.

## Estándar de componentes

### 1. Contrato común
- Inputs: `input.required<T>()` para datos, `input<T>(default)` para opciones.
- Outputs: `output<Event | T>()` con nombres de acción (`save`, `dismiss`, `select`, `search`).
- Host: `host: { style: 'display: block; width: 100%;' }` salvo justificación.

### 2. Cómo se porta un componente de la plataforma (invesnetwork-shared / apps)
El port NO es un copy-paste. Adaptación obligatoria:
1. **Renombrar**: `oma-<name>` / `ds-<name>` → `ux-<name>`, clase `Ux<Name>Component`.
2. **Tokens**: sustituir colores Tailwind hardcodeados (`bg-gray-100`, `text-primary-600`,
   `border-brand-*`, `bg-amber-*`, `text-green-*`…) por utilidades que resuelven a
   tokens del `@theme` de invesfront, o por `var(--ds-*)` directo.
3. **Tipografías/espaciado**: reemplazar `text-[10px]`, `p-1.5`, `h-52`… por
   tokens `--ds-text-*` / `--ds-space-*` / `--ds-size-*` (o utilidad equivalente).
4. **Iconos**: `fa-*` → `ds-icon name="<lucide>"`, SVG inline duplicado → `ds-icon`.
5. **API**: convertir `@Input()/@Output()` viejos a `input()/output()` si procede;
   `CurrencyPipe` y pipes de Angular se mantienen (son estándar, no UI).
6. **Estados**: los estados de dominio (empty/loading/error/selected) usan
   `ds-empty-state`, `ds-badge`, `ds-alert` del DS.

### 3. Registro
- Cada componente se añade a `shared/ux/index.ts`.
- Se registra en `components/taxonomy.md` (tabla CUSTOM compartidos).
- El gate `check-colors.mjs` escanea `shared/ux` igual que `components/`.

## Modelo de composición (estructura + contenido)

Un header NO es un componente rígido: es una **estructura definida en un container**
(`ux-header`) con filas, secciones y subsecciones. Los elementos ux se colocan
internamente en cualquier sección/subsección:

```html
<ux-header [sticky]="true">
  <div class="ux-h__row">                                  ← fila 1
    <div class="ux-h__section ux-h__section--end">         ← sección (derecha)
      <ux-page-title title="Propiedades" subtitle="Listado del inventario"/>
    </div>
    <div class="ux-h__section">                            ← sección
      <ux-list-actions (newItem)="onNew()"/>
    </div>
  </div>
  <div class="ux-h__row">                                  ← fila 2
    <div class="ux-h__section">
      <div class="ux-h__subsection">                       ← subsección
        <ux-filter-bar [options]="filters" (search)="onSearch($event)"/>
      </div>
    </div>
  </div>
</ux-header>
```

Reglas:
- La estructura (filas/secciones/subsecciones) vive **solo** en `ux-header` vía las
  clases `ux-h__row` / `ux-h__section` / `ux-h__subsection` (`::ng-deep`).
- Modificadores de sección: `--end` (push a la derecha), `--grow` (rellena).
- Cualquier `ux-*` puede ir en cualquier sección/subsección; no hay posiciones fijas.
- Para un mini-página lateral: `ux-side-box` con slots `[header]`, body, `[footer]`.

## Verificación (gate)

1. `npm run check:colors` → PASS (sin colores literales, sin literales que redefinen token).
2. `npx tsc --noEmit -p tsconfig.app.json` → RC=0.
3. `npm run build` → RC=0.
4. Consumidor declarado: el componente aparece usado en ≥1 módulo/feature.

## Decisiones tomadas

- D-UX-1 (2026-09-08): capa `shared/ux` por encima de `shared/design`, custom fuera del DS.
- D-UX-2 (2026-09-08): el port prioriza adopción real en la plataforma (property-card,
  side-box, skeleton, filter-bar, activity-timeline, header, page-title, crud/dashboard/list
  actions, toggle).
- D-UX-3 (2026-09-08): **estructura separada del contenido**. `ux-header` es un container
  estructural (filas `.ux-h__row` > secciones `.ux-h__section` > subsecciones
  `.ux-h__subsection`). Los elementos (`ux-page-title`, `ux-*-actions`, etc.) se colocan
  dentro de cualquier sección/subsección. La estructura vive en el container, nunca
  empaquetada en un componente rígido.
- D-UX-4 (2026-09-08): los "page actions" son **piezas separadas** por caso de uso
  (`ux-crud-actions`, `ux-dashboard-actions`, `ux-list-actions`), cada una insertable en
  cualquier sección del header; no un único componente con modos.
- D-UX-5 (2026-09-08): `ux-side-box` sustituye a `ux-side-panel`; regiones mini-página
  `[header]`/body/`[footer]` como slots componibles (contenido libre en cada región).
- D-UX-6 (2026-09-08): familia **dashboard widgets** — `ux-card` es la tarjeta base con
  slots `[header]`/body/`[footer]` (patrón estructura separada D-UX-3); los widgets
  (`ux-kpi-grid`, `ux-chart-card`, `ux-recent-list`, `ux-data-table-card`, `ux-agenda-list`,
  `ux-progress-item`) son piezas compuestas sobre tokens + ds-*.
- D-UX-7 (2026-09-08): `ux-kpi-grid` auto-ajusta columnas según cantidad (4→4, 5–6→3,
  7–8→4) y font-size del valor según longitud del dato (shrink largo); icono alusivo
  `ds-icon` + trend por item. Portado del patrón invesmarket stats-row.
- D-UX-8 (2026-09-08): `ux-data-table-card` envuelve `ds-table` + `ds-pagination`;
  paginación opcional (`paged`), filas clickeables vía `rowsTrack` de ds-table.
- D-UX-9 (2026-09-08): dashboard personalizable — `ux-dashboard-layout` (service de
  estado: filas/cols desktop + páginas mobile, catálogo de secciones, persistencia
  localStorage `inv_ux_layout_*`), `ux-section-outlet` (render por `sectionId` contra
  un registro declarativo), `ux-dashboard-designer` (sidebox sobre `ux-side-box`).
  Portado de `DashboardLayoutService` + `oma-dashboard-designer-sidebox` del platform,
  adaptado a tokens/ds-icon. Icono `grip` añadido al registro Lucide.
- D-UX-10 (2026-09-13): **kit dashboard completo** sobre los gaps detectados en los
  módulos (todos los dashboards duplicaban a mano KPI grids, funnels, feeds y tiles).
  Añadidos `ux-dashboard-shell` (renderer del layout: filas/cols → grid + outlet,
  cierra el trio service+outlet+designer), `ux-quick-actions`, `ux-alert-panel`,
  `ux-pipeline-list`. Ampliados los widgets existentes: `ux-kpi-grid` → `kpiClick`;
  `ux-chart-card` → `type` (grouped/donut/bar) + `max` + empty-state;
  `ux-recent-list`/`ux-activity-timeline` → row click; `ux-progress-item` → emite
  `open` + `percent` unificado (`data().percent` como fallback);
  `ux-data-table-card` → loading/empty; `ux-skeleton` → variantes chart/agenda/timeline.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
