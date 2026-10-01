---
file: plan.md
doc-type: CONTRACTS
level: A1
area: adl-engine
position: 2
title: CONTRACT_DESIGN_PLAN
summary: The Design Plan — the renderer-agnostic output the engine hands to every
  technology adapter. Versioned by schemaVersion; it is the only interface
  between the language and a technology.
---

# CONTRACT — DESIGN PLAN

## CHAPTER 1: SHAPE

### SECTION 01-FIELDS

WRITE INFO: the Plan (`schemaVersion: 1`) has these fields:

| Field | Type | Meaning |
|---|---|---|
| `schemaVersion` | integer | the Plan contract version (`1`) |
| `project` | string \| null | the project the sketch belongs to |
| `theme` | object | `{ ds, mode, complement }` resolved from PAGE → LAYOUT → theme |
| `data` | object | the resolved data layer the binds point into |
| `tokens` | object \| null | token map provided by the design system |
| `designSystem` | object \| null | design-system descriptor |
| `layout` | node[] | the normalized layout tree |
| `page` | node[] | the normalized page tree |
| `meta` | object | `{ pageSlug, layoutName }` |

### SECTION 02-NODE

WRITE INFO: a node is `{ kind, name, address, attrs, children, directives, line }`.
Directives (THEME, DATA, USES…) are kept apart from block children, so a
converter walks blocks and reads intent separately.

## CHAPTER 2: RULES

### SECTION 01-RENDERER-AGNOSTIC

WRITE RULE: the Plan is semantic — blocks, areas, sections, binds and token
roles. It never contains HTML, CSS or a framework primitive.

WRITE RULE: an adapter **consumes** the Plan; it never parses ADL and never
modifies the sketch.

WRITE RULE: a change to a **required** field bumps `schemaVersion`; a new
optional field does not.
