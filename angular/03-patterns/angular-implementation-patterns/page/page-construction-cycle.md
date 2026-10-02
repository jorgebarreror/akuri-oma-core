---
file: page-construction-cycle.md
doc-type: PATTERN
level: L3
area: A2
position: 6
title: PAGE_CONSTRUCTION_CYCLE
summary: The cycle that builds an Akuri-OMA page from any origin — declare the origin,
  CONVERT to our model faithfully (a baseline; never modify before converting), then
  modify; the design system enters only after the structure exists (see ds-incorporation).
category: page
---

# PAGE_CONSTRUCTION_CYCLE — from any origin to an OMA page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the ordered cycle that turns any starting point into a canonical OMA page.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ORIGIN_ADAPTER (one pipeline, a per-origin entry).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONVERT_THEN_MODIFY; DESIGN_PATTERN=FIDELITY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L3 · Governs how a page is CONSTRUCTED · Type: norm

> **Toda página empieza en un ORIGEN. Primero se CONVIERTE a nuestro modelo (fiel: es
> una línea base); sólo después se MODIFICA. El design system entra cuando la
> arquitectura ya está estructurada.**

## Origins (the declared entry point)

| # | Origin | Entry |
|---|---|---|
| **O1** | skeleton / wireframe | minimal scaffold; the author fills |
| **O2** | canonical definition (listado, dashboard, formulario, crud…) | scaffold from the deterministic template |
| **O3** | page in another technology (Angular/React/Vue/HTML) | **translate** (port) |
| **O4** | page from another platform (AI Studio, figma-to-code) | **normalize** |

The origin is **declared** (declare, don't infer) and selects the adapter that produces
the pipeline input.

## Two phases (the order is the rule)

```
ORIGIN ──► PHASE A: CONVERSION (faithful, no modification) ──► BASELINE (OMA)
                                                                    │
                        PHASE B: MODIFICATION (free, audited) ◄──────┘
```

- **Phase A — CONVERSION.** Translate the origin to our architecture **without changing
  it**; produce a **baseline**. It MUST be faithful to the original design.
- **Phase B — MODIFICATION.** Only once the baseline exists, change freely.

**Order invariant (MUST): convert first, modify after. Nothing is modified before it is
converted to our model.**

## The pipeline (common to every origin)

```
0 INGEST    (origin adapter: capture the starting point)
1 ANALYZE   (understand: visual structure, sections, content, states) → PROPOSAL
2 CONVERT   (PHASE A: to our model, faithful, no modification)         ← fidelity
3 BASELINE  (verify the conversion reproduces the original)            ← audited
4 DECLARE   (the target: @akuri-page + descriptor: origin, VL/FL, spine, sections)
5 MAP+BUILD (PHASE B: sections/integrators + logic in business/)
6 AUDIT     (rules + declaration conformance)
7 FIX       (restore conformance)
8 REPORT    (snapshot + ledger)
```

## Fidelity (origins O3/O4)

- Fidelity is to the **visual result**, not to the original implementation.
- The original design is **re-expressed** in the OMA structure (spine + sections), and the
  design system adds nothing on its own (`ds-incorporation`): **structure first, DS after**.
- The **logic is not translated**; it is re-derived in `business/` (contract/state/data).
- Any deviation is **declared**, never silent.

## Enforced by

`page-architecture-declared` (origin + levels declared) · `page-conformance-declared`
(built = declared) · the DS neutrality norm (`ds-incorporation`).

## Out of scope / limits

- Which canonical template (O2) to use is the template catalog's concern.
- The audit/fix by level is defined next.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the cycle holds when the origin is declared, the conversion is faithful (a
verified baseline) and modification happens only after it.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
