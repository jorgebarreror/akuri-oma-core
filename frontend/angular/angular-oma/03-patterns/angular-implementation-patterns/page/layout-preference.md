---
file: layout-preference.md
doc-type: PATTERN
level: L3
area: A2
position: 14
title: LAYOUT_PREFERENCE
summary: >-
  en: A per-USER UI preference (e.g. the icon-sidebar order) has ONE shape, a
  declared default + reset, a LOCAL mirror (SettingsService, instant boot/offline) and a
  BACKEND source of truth (the per-user preferences `extras`, cross-device). es: Una
  preferencia de UI por USUARIO (p.ej. el orden del icon-sidebar) tiene UNA forma, un
  default + reset, un espejo LOCAL y una fuente de verdad en el BACKEND (`extras`).
category: page
---

# LAYOUT_PREFERENCE — store a per-user UI preference (local mirror + backend)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: a UI preference the user adjusts (the icon-sidebar order, default
pages/tabs, visible tools…) must (a) survive reloads, (b) follow the USER across devices,
(c) have a declared default and a reset, and (d) never be visible in the page logic as a
backend concern. es: una preferencia de UI del usuario debe sobrevivir recargas, seguir al
usuario entre dispositivos, tener default + reset, y no mezclar el backend con la lógica
de la página.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_SOURCE_OF_TRUTH; ARCH_PATTERN=SEAM_PORTS_AND_ADAPTERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: the preference is a FIELD on `AppSettings` (`shared/core/settings`, e.g.
`iconOrder: string[]`), with its default in `DEFAULT_SETTINGS` (empty = the declared
order) and a typed setter + reset on `SettingsService` (`setIconOrder` / `resetIconOrder`).
The consumer (e.g. the icon sidebar) reads the value and derives the effective order from
the DECLARED source (e.g. `applyLauncherOrder(APP_LAUNCHER_ITEMS, iconOrder)` → applied
ids first, the rest in default order; unknown ids ignored).

WRITE RULE: the preference is normalised on read/write (dedup, drop unknown) and reset =
a neutral sentinel (empty) that means “use the declared order”. — MUST

### SECTION 02-THE-LOCAL-MIRROR

WRITE INFO: `SettingsService` persists the whole `AppSettings` to `localStorage`
(`inv_settings`) on every change → instant boot + offline. It is a DEVICE mirror, not the
per-user truth.

### SECTION 03-THE-BACKEND-TRUTH

WRITE INFO: the per-user truth is `IamUserPreferencesService` (`GET/PATCH
/api/iam/preferences`) whose `extras` is free-form JSON (`{ [k]: unknown }`).
`HomeBootstrapService` already syncs: on boot it applies `extras` → `SettingsService`, and
`saveToApi()` writes them back.

WRITE RULE: a new preference goes into `extras` (e.g. `extras.iconOrder`) and is wired in
BOTH directions (apply on boot, save on change) — never a new endpoint per preference. — MUST
WRITE RULE: the backend `extras` is the SOURCE OF TRUTH; the localStorage mirror only
avoids a flash before the prefs load. — MUST

### SECTION 04-THE-EDITOR

WRITE INFO: the preference is edited by a DUMB section in a page (e.g. Settings →
Navigation: the icon-order list) that emits intents (`reorder {from,to}`, `reset`) + a
page MOUNT that applies them to the state. Reorder is DRAG & DROP (`@angular/cdk/drag-drop`,
`cdkDropList`/`cdkDrag` → `moveItemInArray`); the SAME preference also powers the consumer's
own drag (e.g. dragging an icon in the sidebar) so both stay in sync.

WRITE RULE: the editor and the consumer share the ONE preference (no duplicated order). — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when the preference has a default + reset, is mirrored in
`SettingsService`, is synced to/from the backend `extras`, and the editor + consumer read
the SAME field.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
