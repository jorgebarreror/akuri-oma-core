# Proposer — how-to-ds-layout

Propose the how-to to add ONE design-system layout PRIMITIVE (layout / container / row / section
/ subsection) under `src/shared/design/components/layout/` (the layout CATEGORY inside
components):

- Standalone + OnPush, selector `ds-<primitive>` (universal, no product prefix).
- Carries NO page-specific logic — pure structural element; page decides position (outside-in).
- Styling uses ONLY design tokens (`var(--ds-*)`) + Tailwind; no hardcoded values; spacing from
  layout domain, surfaces from surfaces domain, never mixed.
- Container supports header/body/footer/aside roles as a parametrizable input.
- Section supports optional subsections.
- Exported in components/layout/index.ts (category barrel), re-exported by components/index.ts.
- New tokens added first via how-to-ds-token.

The how-to MUST contain a `> File:` header, its purpose, architecture, engineering, preconditions,
steps, gate and invocation. Gate: `deterministic/check.py <how-to.md>` exit 0 PASS / 1 FAIL.