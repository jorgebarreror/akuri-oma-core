# Proposer — ds-layout-modular

Propose a rule: a page is built MODULARLY, from the OUTSIDE IN, composing design-system layout
primitives; the page (integrator) decides the POSITION of containers, rows and sections:

- Outside-in order: layout → page → containers (header/body/footer/aside) → rows → sections →
  subsections (optional).
- The design system provides the primitives: layout, container, row, section, subsection — each
  reusable and parametrizable, never carrying page logic.
- Sections render with the reusable components; a section never reimplements a primitive.
- Subsections are optional (few elements → no split).
- A new primitive is added to the design system first (how-to-ds-layout), never invented inline.
- Layout roles mirror the token roles: primary/secondary/accent/contrast/neutral, never a literal
  color; surfaces are contrast-paired (ds-tokens-domain-files).

Why: outside-in modular composition keeps pages declarative, consistent and reusable, and keeps
the look & feel in the design system. The rule MUST contain a `> File:` header, a MUST statement,
its canonical keyword (ds-layout-modular/layout/container/row/section), its gate
(structure-checker, audit), and NO placeholders. Gate:
`deterministic/check-ds-layout-modular.py <rule.md>` exit 0 PASS / 1 FAIL.