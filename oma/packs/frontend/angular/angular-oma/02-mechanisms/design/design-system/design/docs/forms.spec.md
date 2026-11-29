---
file: forms.spec.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: FORMS.SPEC
summary: >-
  Los formularios son **ciudadanos de primera clase**: el patrón más repetido y con más errores del producto.
category: docs
scope: the docs specification
---

# Design System — Spec de Formularios (ciudadanos de primera clase)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Los formularios son **ciudadanos de primera clase**: el patrón más repetido y con más errores del producto.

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

WRITE INFO: > Document: DS-FORMS-001 · Status: ACTIVE · Date: 2026-09-21
> Governs: `shared/design/components/form` (A3) · Fuente: Akuri-OMA `angular-akuri-form-design` (how-to)
> Regla: **todo formulario del sistema debe cumplir esta spec**. Un form NO es un conjunto libre de inputs: es una estructura gobernada por leyes deterministas que un checker audita en CI.

---

## 1. Declaración

Los formularios son **ciudadanos de primera clase**: el patrón más repetido y con más errores del producto.
Por eso se gobiernan por leyes especiales (spec + checker determinista `check-form.py`), igual que cualquier
otro artefacto Akuri-OMA: A1 metodología → A2 spec → A3 construcción → verificación por gate.

## 2. Anatomía de un formulario

```
section (ds-container kind="section")            ← el form vive dentro de una sección
└─ form (ds-form)
   ├─ subsection "fields" (o row)                 ← agrupación; cada row puede llevar subtítulo + instrucciones
   │   └─ ds-form-grid [cols=1|2|4|6] [gap]        ← retícula de columnas
   │       └─ ds-form-field                          ← UN elemento = label + control + hint + errors[]
   │           ├─ label                              (obligatorio; * si required)
   │           ├─ control (ds-form-input / select / textarea / ...)
   │           ├─ hint                               (invisible; aparece al enfocar el control)
   │           └─ errors[]                           (un <p> por cada error detectado)
   └─ subsection "actions"                          ← acciones (submit/cancel)
```

- El formulario se despliega dentro de un espacio que **generalmente es una sección**.
- Los elementos pueden agruparse en **rows**: cada row puede tener **subtítulo** e **instrucciones** antes del bloque de inputs (`ds-form-section` con `title` + `description`).
- **Retícula**: los elementos se despliegan en **1, 2, 4 o 6 columnas** (`ds-form-grid [cols]`).
- **Separación**: gap horizontal **y** vertical que impide que los elementos se sobremonten (`--ds-gap-*`).

## 3. Anatomía del elemento (ds-form-field)

Todo elemento tiene exactamente:
| Parte | Regla |
|---|---|
| `label` | Siempre presente; `for` apunta al control; `*` si `required`. |
| `control` | Cualquier `ds-form-*`; el estado del field se propaga al control. |
| `hint` | Invisible por defecto; aparece al **enfocar** el control (`:focus-within`). |
| `errors[]` | **Uno por cada error detectado**; se muestran solo si el estado es `error`/`warning` y el campo fue tocado. |

A11y: el control expone `aria-invalid` y `aria-describedby` → id del hint/error activo.

## 4. Estados (el borde cambia según el estado)

| Estado | Significado | Borde | Token |
|---|---|---|---|
| `default` | pristine / sin tocar | neutral (borde base) | `--ds-form-input-border` |
| `success` | dato correcto / validado | verde | `--ds-form-input-border-success` |
| `error` | dato equivocado / inválido | rojo | `--ds-form-input-border-invalid` |
| `warning` | advertencia | ámbar | `--ds-form-input-border-warning` |
| `neutral` | immutable / readonly / disabled | gris | `--ds-form-input-border-neutral` |

El **borde es responsabilidad del control** (no del field): el field propaga `state` → el control
renderiza su propio borde. El `neutral` aplica cuando el dato no puede editarse (immutable).

## 5. Tokens

- Estados → `--ds-color-state-*` (primitivo) y `--ds-status-*` (composite). Neutral ya existe como `--ds-status-neutral`.
- Form → `tokens/composites/forms.css`: `--ds-form-input-border*`, `--ds-form-input-bg*`, `--ds-form-focus-ring*`.
- Gaps → `--ds-gap-*`. Retícula → `repeat(cols, minmax(0, 1fr))`.

## 6. Contrato de componentes

| Componente | Entrada clave | Regla |
|---|---|---|
| `ds-form-grid` | `cols ∈ {1,2,4,6}`, `gap` | `display:grid; grid-template-columns: repeat(cols,1fr)`; gap H+V por tokens. |
| `ds-form-field` | `label`, `for`, `hint`, `errors[]`, `state` | label + control + hint(focus) + errors[]; estados `default/neutral/success/warning/error`. |
| `ds-form-input` (+select/textarea) | `state` | borde por estado; `aria-invalid`; `aria-describedby`. |
| `ds-form-section` | `title`, `description` | row con subtítulo + instrucciones. |

## 7. Auditoría (gate determinista)

`check-form.py` (en `angular-akuri-form-design/tools/`) audita cada página de form:
1. El form está dentro de una `section`.
2. Cada campo usa `ds-form-field` (prohibido el `input`/`div.ds-form-field` legacy suelto).
3. El `ds-form-field` tiene `label`, control, y renderiza `errors[]` (uno por error).
4. `ds-form-grid` usa `cols ∈ {1,2,4,6}` y gap por tokens (no magic numbers de layout).
5. Estados por token (`--ds-*`), **nunca** hex/rgb literales.
6. A11y: `aria-invalid` + `aria-describedby` en los controles.

Un form que falle el gate **no pasa a producción**.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
