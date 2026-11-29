---
file: how-to-html-to-page.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_HTML_TO_PAGE
summary: >-
  en: Canonical recipe to convert an HTML/CSS/JS page into a page that the mechanism
---

# How-to: HTML → página Akuri-OMA

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Canonical recipe to convert an HTML/CSS/JS page into a page that the mechanism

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

WRITE INFO: en: Canonical recipe to convert an HTML/CSS/JS page into a page that the mechanism
`angular-akuri-oma-page` audits (ÁREA A structure + ÁREA B design). Two builders:
`analyze-html` (plan/propuesta) and `build-html-page` (página). Both are idempotent
(`--action create|audit|fix`).

| es: Receta canónica HTML/CSS/JS → página OMA. Dos builders: `analyze-html` (plan) y
`build-html-page` (página). Idempotentes.

## Context

Anclas que aporta el usuario:

| Ancla | Flag | Fases | Qué es |
|---|---|---|---|
| Entrada | `--html` | 1–2 | archivo o carpeta `html+css+js` (ruta design-first) |
| Página Angular | `--page-file` | 1 (existing-page) | `*.page.ts` ya construido que se va a normalizar |
| Módulo | `--module-root` | 1–2 | carpeta que posee `<module>.routes.ts`; la página va a `<module-root>/pages/<page>` |
| Design system | `--design-system` | 1–2 | ruta al DS (copia del A3 real) |
| api-sdk | `--api-sdk` | 4 | ruta al cliente tipado (contacto único al backend); opcional en 1–3 |
| Página | `--page` | 1–2 | slug kebab |
| Layout | `--layout` | 2 | layout de la cadena de montaje (default `main-layout`) |
| Ruta | `--protocol` | 1 | `design-first` (default), `business-logic-first` o `existing-page` |

## Protocolo — 4 fases, 3 rutas

WRITE RULE: toda conversión recorre **4 fases**. La única diferencia entre rutas es
**cuál es el punto de partida**: cambia la fase 1 (de dónde arranca el análisis) y la
fase 2 (de dónde sale la página). Las fases 3 y 4 son **idénticas en las tres rutas** y
**convergen en el mismo artefacto**: la página Akuri-OMA canónica.

| Fase | design-first — SÍ hay diseño preliminar | business-logic-first — NO hay diseño preliminar | existing-page — YA existe la página |
|---|---|---|---|
| 1 | `1-analyze-html` — analizar el diseño preliminar (HTML/CSS/JS) | `1-inventory-api-sdk` — inventariar api-sdk / backend / BD: qué datos existen de verdad | `1-analyze-source` — snapshot de la página + split de su markup + inventario de elementos clave |
| 2 | `2-convert-mock` — los modelos se proponen desde ese diseño y viajan con mock | `2-propose-design` — se **propone** el diseño OMA sobre esos datos; los modelos ya vienen alineados al backend | `2-normalize` — se reordena al esqueleto OMA **reemitiendo el markup preservado**; `business/` e `i18n/` no se regeneran |
| 3 | `3-adjust-design` — ajustes manuales del diseño | igual | igual |
| 4 | `4-wire-logic` — lógica con data real y conexión al api-sdk | igual | igual |

- **design-first** (la herramienta actual): hay diseño preliminar, así que la fase 1 lo
  analiza y la fase 2 traduce ese diseño a secciones + modelos propuestos + mock;
  `dataOrigin` arranca en `mock` y el backend se conecta recién en la fase 4.
- **business-logic-first** (otras circunstancias): no hay diseño preliminar, así que la
  fase 1 parte del api-sdk/backend/BD —datos que sabemos que existen— y la fase 2 propone
  un diseño Akuri-OMA que los gestione; `dataOrigin` es `api-sdk` desde el inicio, sin
  paso de mock intermedio.
- **existing-page** (página Angular ya construida, mal ordenada): la fase 1 guarda el
  snapshot `docs/source/original.page.ts.txt`, parte la plantilla en
  `docs/source/sections/*.html` y escribe `docs/proposal/source.inventory.json` con los
  **elementos clave** (textos, handlers, `state.*`, ids, imports de `business/`, clases de
  área). La fase 2 reordena al esqueleto OMA sin tocarlos: el **integrador es la plantilla
  original** con cada bloque cambiado por su `<div app-…-section>`, las secciones reemiten
  su markup (miembros de clase como `computed`/métodos se copian junto a la sección que
  los usa) y `business/` + `i18n/` se **preservan**; se valida con `check-normalize`.
- El plan (`integration.plan.json`) registra `protocol{route,phase,phases}`;
  `check-proposal` lo valida y lo imprime.

## How — FASE 1: analizar

```
INVOKE --tool ts-node how-to/cross-cutting/how-to-html-to-page/tools/analyze-html.ts
WRITE INFO:   --html <p> --module-root <abs> --design-system <abs> --page <kebab> [--api-sdk <abs>]
WRITE INFO:   [--protocol=design-first|business-logic-first]
INVOKE --tool ts-node how-to/cross-cutting/how-to-html-to-page/tools/analyze-source.ts   # existing-page
WRITE INFO:   --page-file <abs .page.ts> --module-root <abs> --design-system <abs> --page <kebab>
```

Escribe `docs/proposal/integration.plan.json` (contrato, `protocol.phase = 1`) y
`proposal.md`. Detecta secciones estructurales, mapea tags → `ds-*`, extrae modelos/mock e
i18n. `check-input` valida las anclas de las fases 1–2 (html, módulo, DS, página); sin
`--api-sdk` emite WARN porque el api-sdk sólo lo exige la fase 4.

`analyze-source` (ruta `existing-page`) añade el snapshot de la página entrante (nunca se
sobreescribe), `docs/source/template.raw.html`, `docs/source/template.extracted.html`,
`docs/source/sections/<id>.html` y `docs/proposal/source.inventory.json`. Re-ejecutarlo
sobre una página ya normalizada **lee el snapshot**, así que es idempotente.

## How — FASE 2: convertir (modelos propuestos + mock)

```
INVOKE --tool ts-node how-to/cross-cutting/how-to-html-to-page/tools/build-html-page.ts
WRITE INFO:   --html <p> --module-root <abs> --design-system <abs> --page <kebab> [--api-sdk <abs>]
WRITE INFO:   [--layout=main-layout] [--protocol=design-first|business-logic-first] [--action=create|audit|fix]
```

Genera orquestador (`page.ts`), integrator con la cadena
`ds-container kind=page → container → row → section`, secciones tontas, `business/`
(state signals + data mock + models), i18n, docs y el wire lazy en
`<module>.routes.ts` (el fichero de rutas es compartido: se parchea, nunca se reescribe).
Fija `protocol.phase = 2`.

Con `--protocol=existing-page --action=fix` el builder **no inventa markup**: el
integrador se genera reemitiendo `docs/source/template.raw.html` con cada bloque cambiado
por su slot, cada sección emite su `docs/source/sections/<id>.html` (migrando chips a
`ds-badge` e importando el DS que usa), se copian junto a la sección los miembros de clase
que su template sigue llamando (`activeGroup`, `stagePct`, …) y `business/` + `i18n/` se
**preservan** (`PRESERVED:` en salida). El `page.ts` original sólo cambia su `template:`
por el host del integrador: selector, `providers`, `imports` y miembros se conservan.

Verificación de la fase: `check-proposal <pageRoot>` (+ `check-normalize <pageRoot>` en
la ruta existing-page) y `tools/03-run-gate/run-html-to-page.ts` → `angular-akuri-oma-page`
ÁREA A (structure) + ÁREA B (design), `PASS — FAILs=0, WARNs=0` en ambas.

## How — FASE 3: ajustes manuales del diseño

WRITE RULE: el diseño se ajusta **a mano** (secciones, cadena, layout, modelos visuales).
A partir de esta fase los builders se ejecutan SOLO con `--action=audit`; `--action=fix`
pisaría las ediciones hechas a mano.

WRITE RULE: `docs/proposal/` es **derivado** del HTML y siempre se refresca; el **código**
de la página (`sections/`, `integrators/`, `<page>.page.ts`, `business/`) es `create` y
sobrevive a las re-ejecuciones.

```
INVOKE --tool ts-node how-to/cross-cutting/how-to-html-to-page/tools/build-html-page.ts
WRITE INFO:   <mismas anclas> --action=audit     # 0 FAIL
INVOKE --tool ts-node tools/03-run-gate/run-html-to-page.ts --page-root <moduleRoot>/pages/<page>
WRITE INFO: content
```

El gate A+B tras cada ajuste es el criterio de **aprobación del diseño** (fin de fase 3).

## How — FASE 4: lógica con data real

WRITE RULE: la capa de lógica es **separada** del diseño. El modelo tipado es el contrato:
`business/state/` y `sections/` no cambian al conectar.

1. En `business/data/<page>.data.service.ts` poner `readonly useMock = false;`.
2. Sustituir el `TODO` por el endpoint del api-sdk (`--api-sdk`) y su mapeo al modelo de
   la página; sin `HttpClient` crudo — el gateway del módulo / api-sdk es el único contacto.
3. Re-ejecutar `check-proposal` + el gate A+B.

## Report (cierre)

```
INVOKE --tool ts-node how-to/docs/how-to-report-run/tools/build-run-summary.ts --page-root <abs> --gate-pass=true
INVOKE --tool ts-node tools/04-report/check-run-summary.ts <abs>
INVOKE --tool ts-node tools/04-report/prune-runs.ts <abs>
WRITE INFO: content
```

## Definition of done

- `check-input` exit 0 (anclas de las fases 1–2 presentes; api-sdk advertido si falta).
- `check-proposal` exit 0 (plan = contrato, DS en catálogo, `protocol` válido, fase 2).
- gate `angular-akuri-oma-page` ÁREA A + ÁREA B exit 0 (0/0) — aprueba el diseño.
- fase 4: `useMock = false` cableado al api-sdk y gate repetido.
- snapshot fechado en `docs/reports/report-<ts>/` (≤3, prune).

| es: finished — página creada, diseño aprobado por el gate A+B y, si aplica, lógica
conectada al api-sdk en la fase 4.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
