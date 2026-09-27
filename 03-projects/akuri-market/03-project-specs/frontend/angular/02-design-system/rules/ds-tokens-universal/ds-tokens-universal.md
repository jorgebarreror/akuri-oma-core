# Rule — ds-tokens-universal (parametrizable, exportable design system)

> File: 03-project-specs/frontend/angular/02-design-system/rules/ds-tokens-universal/ds-tokens-universal.md
> Level: L4 (per-technology) · Gate: structure-checker (portability audit) · Kind: rule (boundary)

The design system is a UNIVERSAL, PARAMETRIZABLE layer: it is not coupled to a product, a brand,
or a single project. It MUST be exportable to other projects and re-parameterizable through a
single configuration surface. The system carries NO product name, NO product brand values, and
NO product-specific component logic.

- The design system MUST NOT embed product-specific names/prefixes (e.g. `oma-`, product name in
  selector/class/file names). The generic prefix is `ds-` for tokens and `ds-` for selectors
  (`ds-button`, `ds-container`). — MUST
- Brand values (palette, fonts, logos, radii, spacings) MUST NOT be hardcoded inside the design
  system; they MUST be injected from a single, replaceable configuration surface (the theme
  parameterization: the `brand` color category in `tokens/primitives/colors.css` — the anchor
  `--ds-color-brand-<role>` — + a theme entry point). — MUST
- The design system MUST be consumable by MULTIPLE instances/surfaces of the SAME workspace
  (shared lib) AND reusable in ANOTHER project by re-parameterizing the configuration surface —
  the same code, different values. — MUST
- Component/layout primitives MUST be implemented against the tokens (ds-tokens-only,
  ds-tokens-domain-files) so the SAME implementation renders differently per theme/project
  without code change. — MUST
- A product that consumes the design system MUST NOT modify its internals; it configures the
  surface and composes primitives (design-system-consumption). — MUST
- Product-specific styling/roles MUST be expressed as tokens in the configuration surface, never
  as ad-hoc patches to the design system. — MUST
- Exceptions are a methodology decision, never a per-project freedom. — MUST

## deterministic

Co-located `deterministic/check-ds-tokens-universal.py`: scans the design system for
product-specific names/prefixes, hardcoded brand values, and product-coupled component logic;
verifies the token files are importable/exportable and the configuration surface exists. Exit 0
PASS / 1 FAIL.

## probabilistic

Co-located `probabilistic/propose-ds-tokens-universal.md`: proposes the rule (a universal,
parametrizable design system is reusable across products and projects).

## map

Audited by the `ds-tokens-universal` rule gate during architecture → engineering →
functionality.