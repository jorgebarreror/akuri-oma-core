---
file: element-groups.md
doc-type: PATTERN
level: L3
area: A2
position: 3
title: ELEMENT_GROUPS
summary: Special element groups of a page (icons, forms, images, multimedia) with their
  dedicated handling; each group lives preferably in its OWN section, and the norms apply
  to that section alone, non-invasive by default, token-styled, accessible and declared.
category: design
---

# ELEMENT_GROUPS — special handling for element groups

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the element groups that require dedicated handling beyond plain structural primitives.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ELEMENT_GROUPS (a group = one concern with its own rules).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=OPT_IN_STYLING.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L3 · Governs how specific element groups are handled in a page · Type: norm

> **Ciertos elementos no se tratan como HTML crudo: cada grupo (iconos, formularios,
> imágenes, multimedia) tiene su primitivo, sus características obligatorias y su
> default NO invasivo.**

## The groups and their handling

| Group | DS primitive (today) | Required characteristics |
|---|---|---|
| **Iconos** | `ds-icon` (sources: lucide / fa / custom via `ds-icon-registry` + `ds-external-icon-registry`) | always from the **icon system** (never an inline SVG icon); `color` defaults to `currentColor`; **size presets** (`xs/sm/md/lg/xl`); token-styled |
| **Formularios** | `ds-form-field` (label + control slot + hint + `errors[]`) + controls (`ds-form-input/select/checkbox/radio/switch/date/time/textarea/upload`) | declared **validation** (`pageMetadata.logic.formValidation`); control `state` (`default/neutral/success/warning/error`); a11y (`aria-describedby`, `aria-live`); functional states (disabled/loading/submit) and feedback banners (`ds-error-banner`/`ds-notification-banner`) |
| **Imágenes** | `ds-image` (uses `ngSrc`/NgOptimizedImage; `alt` required; opt-in `radius`/`aspect` frame) | optimized loading (`ngSrc`), explicit `width`/`height` or `fill`, `loading="lazy"`, mandatory `alt`; NEVER a raw `<img src>`; the DS adds only an **opt-in frame** |
| **Multimedia** | `ds-media` (`video`/`audio`; `controls` default on; `captions` tracks; `poster`; opt-in `radius` frame) | controls, captions/subtitles (a11y), `poster`, lazy (`preload`); token-framed, opt-in |

## Scope: one group per section (isolated)

A special element is placed **inside a section like any other content**, but:

- **Preferably each group lives in its OWN section**: one image, one form, one icon set,
  one multimedia block per section. Small icons that decorate other content are the
  exception (they belong to the section that uses them).
- **The group's norms apply to THAT section alone** and **never leak** to the rest of the
  page: a form's validation/states, an image's optimization, a multimedia's captions are
  local, not page-wide.
- The section **declares its group** (declare, don't infer): by its name
  (`<page>-<id>-form.section.ts`, `-image`, `-media`, `-icons`) and/or a marker, so the
  right group norm is audited against it without inferring from the markup.
- This keeps the isolation the whole model relies on: a section is a sealed unit; special
  handling is a property of that unit, not of the page.

## Common characteristics (every group)

1. **Non-invasive by default**: a group adds semantics/structure, never a look, unless
   configured (see `ds-incorporation`).
2. **Section-scoped**: applies to its own section; one group per section (preferably).
3. **Token-styled**: every visual value is a token; never a literal color/size.
4. **Accessible**: the a11y contract (role/label/alt/captions/describedby) is mandatory.
5. **Declared**: what the group is (and any deviation) is declared, never inferred.
6. **i18n**: any user-visible text (labels, hints, errors, captions) is translatable.

## Gaps to close

- All four groups now have a primitive: icons (`ds-icon`), forms (`ds-form-field` + controls),
  images (`ds-image`), multimedia (`ds-media`). Gate: `no-raw-img` (images use `ngSrc` + `alt`).
  Note: `ds-surface` still renders raw `<img [src]>`/`<video>` for backgrounds; migrate it to
  `ngSrc` to be fully consistent (DS task).

## Enforced by

Icons: the icon-system rule (legacy `InvIconComponent`/inline icons forbidden). Forms:
functional-states + feedback. Images/multimedia: to be gated when the primitive lands.

## Out of scope / limits

- The DS catalogue itself (`design-system.md`) and tokens (`semantic-tokens.md`).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the norm holds when each element of a group uses its primitive and satisfies
the required characteristics, non-invasive by default.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
