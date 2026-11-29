---
file: 06-pages.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 7
title: PRINCIPLE_PAGES
summary: How a page is built — a view with a lifecycle and a single descriptor, split in two
  decoupled layers (logic in business/, experience in the view), with two declared
  complexity axes (FL × VL), a structural composition, a construction cycle, a
  non-invasive design system and a token contract.
---

# 06 — Pages

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: what a page IS, why it is split the way it is, and how it is built and audited.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOGIC_UI_DECOUPLING; ARCH_PATTERN=NESTED_CONTAINERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT; DESIGN_PATTERN=OPT_IN_STYLING.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Everything about a page, in the order it matters

## 1. What a page is

A page is a **VIEW shown on a device**, with a **lifecycle** and a single **descriptor**.
The view is **state**, not markup. It has **two layers that never import each other**,
united by the descriptor:

- **The logic layer** lives in `business/` — state, interaction, data, models.
- **The visual layer** — the orchestrator composes sections (and, if needed, integrators)
  and renders; it never reaches the backend.
- **The descriptor** is the bridge (identity, structure, logic, seo, ai, lifecycle).

## 2. The lifecycle (M1–M4)

1. **M1 OPEN** — initial render with no user: a declared initial state (loading → data, or
   empty/error/offline); a primary load if the page is data-driven.
2. **M2 INTERACT** — the user acts; the view reacts to state. Interaction always flows
   `section @Output → orchestrator → state action`.
3. **M3 CLOSE** — leave no open processes (idempotent teardown).
4. **M4 RESUME** — a carried-over view is reconstructed from a snapshot without repeating
   the whole lifecycle: **read the snapshot first; if it is too old or absent, read the
   backend** (in `invesnetwork` this is `core/services/working-memory.service.ts`).

## 3. The two layers, in practice

```
business/                                 # LOGIC (Angular files)
  contracts/<page>.state.contract.ts      # the SEAM the view depends on
  state/<page>.state.service.ts           # state + interaction + lifecycle
  data/<page>.data.service.ts             # the ONLY backend contact (real vs mock)
  data/<page>.mock.data.ts                # fake data, SAME type as the real
  models/<page>.model.ts                  # typed models
```

The **orchestrator** (`<page>.page.ts`) is the composition root: it consumes the state
contract and passes each section its data via `@Input`. **Sections are dumb**: they render
what they receive and emit `@Output`; they never inject state, never load data.
Any logic that appears in the page is **UX logic**, never business logic — business rules
live in the backend.

## 4. The descriptor (declared, never inferred)

- **Machine-readable**: `pageMetadata.set({ ui, logic, seo, ai, lifecycle })`.
- **Human-readable**: a comment block in the orchestrator, marker `@akuri-page`, with
  `page, route, view, function, spine` (+ optional `layout, sections, logic, lifecycle`).

## 5. Two independent complexity axes

```
PÁGINA = función(FL) × vista(VL)
  FL (lógica):  FL0 static · FL1 read · FL2 local interaction · FL3 backend actions · FL4 workflows
  VL (experiencia visual):
      VL1 single file · VL2 sections · VL3 integrators (per-size) · VL4 config-driven
```

They are independent and both **declared** (`logic.functionLevel`, `ui.viewLevel`). A
simple page is declared `VL1/FL0` and is **audited as such** — no exaggerated construction.

## 6. The structural composition (matryoshka)

The view is built with the OMA structural primitive (`ds-container`), a **spine of marked
kinds**:

```
display → page → area → row|block → section → subsection → content
```

- **Exactly one `page`** container (the page canvas); **areas** named `header|aside|body|footer`;
  **containers position, sections contain**; `body` is the only scroller; every piece
  **declares its kind** (no exceptions).
- The **structure is always at least the minimal spine** (`page → body → section`).

This spine is described, technology-neutrally, in **ADL** — the Akuri Design Language owned
by `akuri-adl`. The sketch (`LAYOUT`/`PAGE`/`AREA`/`SECTION`/`CONTENT`) is the design; this
pack **consumes** it and its renderer-agnostic **Design Plan** (`schemaVersion: 1`), and
realizes it for Angular through the page-spec. ADL is never restated here: the grammar and
the vocabulary live in `akuri-adl` and nowhere else.

## 7. The construction cycle (from any origin)

Every page starts at a declared **origin**: **O1 skeleton**, **O2 canonical template**,
**O3 another technology**, **O4 another platform (AI Studio)**. Then:

- **Order invariant: CONVERT first, MODIFY after.** Convert the origin to our model
  **faithfully** (a verifiable **baseline**); only then change. Fidelity is to the
  **visual result**; the logic is re-derived in `business/`.

## 8. The design system enters after the structure

The DS is applied **once the architecture is structured**, and is **non-invasive by
default** at the container/section level: **0 padding, 0 margin, 0 surface**; styling is
**opt-in locally** per container/section. This is what preserves the original design when
converting.

## 9. Special element groups (section-scoped)

Icons (`ds-icon` + registries), forms (`ds-form-field` + states + a11y), images and
multimedia (primitives pending) have dedicated handling. **Preferably one group per
section**, and the group's norms apply to **that section alone** — isolated, never leaking
to the rest of the page. The section declares its group by name/marker.

## 10. Tokens: the whole look is a small group of files

Every element/component is **semantically coupled to the tokens** (no literal visual
value). The look (borders, corners, shadows, colors, typography) is a **small group of
files** (`tokens/` + `theme.css`). **Switching DS or theme = re-binding tokens**, never
editing components.

## 11. How a page is audited (the same way it was declared)

The audit reads the `@akuri-page` declaration and checks the **built** page against it:
the declared VL/FL must match the real files (sections/integrators/logic), and the declared
sections must resolve. **Declared = built.** Plus the general rules: structure
(`page-container-single`, `container-kind-declared`, `area-role-named`), logic layer
(`business-layer-structure`, `state-contract-required`, `mock-switch-isolated`,
`logic-no-design-import`), and backend (`no-http-client-in-page`).

## Where each idea is enforced

Patterns: `page-model`, `logic-layer`, `page-composition`, `page-view-levels`,
`page-function-levels`, `page-construction-cycle`, `nested-containers-and-siblings`;
design: `ds-incorporation`, `element-groups`, `token-contract`.
Rules: the `angular-page` ruleset (12 selected).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a page holds when it declares its architecture, the two layers are decoupled,
the composition respects the spine, the declared levels match the built files and the
audit passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
