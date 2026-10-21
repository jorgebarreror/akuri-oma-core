---
file: page-composition.md
doc-type: PATTERN
level: L3
area: A2
position: 4
title: PAGE_COMPOSITION
summary: The Akuri-OMA structural norm for building pages — a matryoshka of marked
  containers (page container → areas → groupers → sections → subsections → content),
  independent of the design system that implements the primitive.
category: page
---

# PAGE_COMPOSITION — the Akuri-OMA structural norm

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the structural norm every Akuri-OMA page follows, however it is implemented.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide; each technology states its own implementation).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NESTED_CONTAINERS (matryoshka composition).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L3 · Governs the STRUCTURE of a page (not its logic, not its design) · Type: norm

> **Toda página Akuri-OMA se compone como una muñeca rusa: contenedores marcados que
> delimitan y posicionan, secciones que contienen, todo recursivo y modular.**
> La NORMA es de Akuri-OMA; el design system solo IMPLEMENTA el primitivo.

## The primitive is OMA, not the DS

The structural primitive is **an OMA characteristic**: a marked container. Any design
system may implement it, but the norm is the same. In Angular today the primitive is
`ds-container`, which carries its **kind** (its level in the spine). The norm names the
levels; the implementation binds them to the primitive.

## The spine (kinds)

```
display → page → area → row | block → section → subsection → content
```

| Level | Role | Responsibility |
|---|---|---|
| `display` | layout shell | wraps `<router-outlet>` (+ design-mode FAB). LAYOUT ONLY |
| `page` | **page container** | the page canvas: bounds the page, fills its space, NEVER scrolls |
| `area` | structural area | a complete region placed in the page: `header`/`aside`/`body`/`footer` |
| `row` / `block` | groupers | position only (flex row / column); group areas or sections |
| `section` | content block | a labelled content block (one file) |
| `subsection` | sub-content | lives ONLY inside a `section` |
| `content` | leaf | the innermost block; lives ONLY inside a `section`/`subsection` |

## Composition rules (strict — MUST)

1. **C1 — single page container.** A page has **exactly one** `page` container (the outer matryoshka).
2. **C2 — areas by name.** An `area` is named by its shell role (`header`|`aside`|`body`|`footer`); the **layout** prefixest it with `shell-` (`shell-header`/`shell-body`/…) so it is not confused with the **page** area of the same role; **`body`/`shell-body` is the only area that scrolls**; the page itself never scrolls.
3. **C3 — containers position, sections contain.** User content lives only in `section`/`subsection`/`content`; `display`/`page`/`area`/`row`/`block` are structural (position) only.
4. **C4 — canonical nesting.** `subsection` inside a `section`; `content` inside a `section`/`subsection`; every piece passes through the spine.
5. **C5 — everything is marked.** Every primitive declares its `kind` (and an area its `name`) so the composition is auditable.
6. **C6 — modular.** Every block/section is its own file; the page does not accumulate lines — complexity is achieved by composition, not by size.

Recursion is allowed and expected: `page → body(area) → block → block → section → subsection → content`.

## Angular implementation (today)

`ds-container` is the primitive: `<ds-container kind="area" name="header"> …`. It carries
the markers as host attributes (`data-container`, `data-name`, `data-page`) and enforces
the roles in its styles. Real usage: `kind="page"` (39), `area` (426), `row` (250),
`section` (573), `subsection` (25). A `*-section-outlet.section.ts` dispatcher may render
sections dynamically; it does not change the norm.

Evidence: `design-system/design/components/layout/ds-container.ts`,
`design-system/design/system/themes/theme.model.ts` (`DsContainerKind`, `DS_KIND_LEVEL`).

## Enforced by

`page-container-single`, `container-kind-declared`, `area-role-named`.

## Out of scope / limits

- **Why/where** the page is deployed (layout, routing) is the module's concern.
- Which levels a page actually uses depends on its **view complexity** (levels pattern).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the norm holds when the structure rules return exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
