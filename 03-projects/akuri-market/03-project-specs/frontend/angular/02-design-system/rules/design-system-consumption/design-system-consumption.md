# Rule — design-system-consumption

> File: 03-project-specs/frontend/angular/02-design-system/rules/design-system-consumption/design-system-consumption.md
> Level: L4 (per-technology) · Gate: connection-checker (consumption audit) · Kind: rule (boundary)

Pages and showcase consume the akuri-front design system (`src/app/shared/design`); they never
re-implement its concerns ad-hoc. The showcase is the ONLY static example surface.

- Pages MUST render with design-system components (`shared/design/components`) and design tokens
  (`shared/design/tokens` + `theme.css`) — they MUST NOT hand-roll UI primitives that the design
  system already provides. — MUST
- Fonts MUST come from `shared/design/fonts`; pages MUST NOT declare their own `@font-face` ad-hoc. — MUST
- The showcase (`shared/design/showcase`) is the ONLY place where static/sample data is allowed.
  Functional pages under `src/app/modules/` MUST show real akuri-back data (no mock; see
  api-sdk-only-contact). — MUST
- Design-system components are standalone + OnPush and MUST be reusable (no page-specific logic
  inside a design component; a page-specific piece is a page/feature component under
  `src/app/modules/`, composed from design components). — MUST
- New UI primitives MUST be added to the design system (via how-to-ds-component), not
  inlined in a single page. — MUST

Exceptions are a methodology decision, not a per-page freedom. — MUST