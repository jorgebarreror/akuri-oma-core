# Proposer — design-system-consumption

Propose a rule:pages and showcase consume the akuri-front design system (`src/shared/design`);they
never re-implement its concerns ad-hoc:
- Pages MUST render with design-system components (`shared/design/components`) and design tokens
  (`shared/design/design-system`);they MUST NOT hand-roll UI primitives that the design system already
  provides..
- Fonts MUST come from `shared/design/fonts`; no ad-hoc `@font-face` in pages..
- The showcase (`shared/design/showcase`) is the ONLY static-data surface; functional pages
  MUST show real akuri-back data (no mock;; api-sdk-only-contact..
- Design-system components are standalone + OnPush and reusable;; page-specific pieces live under
  `src/modules/`, composed from design components..
- New UI primitives MUST be added to the design system (via how-to-ds-component),not
  inlined in a single page..

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(design-system-consumption/showcase/tokens/components), its gate ((connection-checker,audit),and
NO placeholders.. Gate: `deterministic/check-design-system-consumption.py <rule.md>` exit 0 PASS / 1 FAIL.