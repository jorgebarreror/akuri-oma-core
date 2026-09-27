# Proposer — build-on-demand

Propose a rule: design-system elements are built ONLY when a real consumer exists;
nothing is built "just in case" ("por si acaso"). This closes the gap between
`skeleton-vs-population` (HOW to build in two phases) and `design-system-consumption`
(what consumes what): neither required a REAL consumer to exist before a component
was created.

## What it covers
- A design-system component MUST have at least one real `<ds-<name>>` usage in the
  target instance's showcase pages or feature modules. Exported but unconsumed = error.
- No speculative components for hypothetical futures (dashboard KPIs, generic tables,
  calendars) until a real page/module needs them.
- Undesirable-but-possible states (error/danger/warning/empty/loading) are handled
  INSIDE components that already exist (a field's error state, an alert's danger tone),
  never as separate speculative components.
- Removing the last consumer removes the component too (no orphans).
- Infrastructure components (the `components/layout/` primitives + the design-tools entry point)
  are the founding layer and are exempt; the audit targets UI/behavior primitives.

## What it does NOT cover
- Not a naming/structure rule (that is how-to-ds-component).
- Not the two-phase construction order (that is skeleton-vs-population).
- Not WHAT a component must render (that is ds-tokens-*, design-system-consumption).

## INSTANCE-NEUTRAL (mandatory)
This rule (and its deterministic check) NEVER references a concrete instance: no
`akuri-front`, no `AkuriMarket-platform`, no `src/app/...` or `src/shared/...` paths.
The check REQUIRES `--root --instance --design-root --consumers` every time; if any
is missing the engineering audit does not run and the missing argument is reported.
The check never guesses where an instance lives.

## Rationale
Engineered today in the showcase build: 5 components (ds-button, ds-badge, ds-alert,
ds-field, ds-empty-state) were created and ALL are consumed by the 12 OMA pages.
`ds-card`, `ds-table`, `ds-modal`, `ds-calendar` were deliberately NOT built — they have
no consumer. During review, two unused imports ("por si acaso") were removed. This rule
makes that discipline enforceable: the deterministic gate fails any component without
a consumer.

## Conformance
The rule MUST contain a `> File:` header, MUST statements, the canonical keyword
(build-on-demand / consumer / just in case / por si acaso), its gate (connection-checker,
usage audit), NO placeholders, and NO instance-coupled paths.
Gate: `deterministic/check-build-on-demand.py <rule.md> [--root --instance --design-root --consumers]`
exit 0 PASS / 1 FAIL.