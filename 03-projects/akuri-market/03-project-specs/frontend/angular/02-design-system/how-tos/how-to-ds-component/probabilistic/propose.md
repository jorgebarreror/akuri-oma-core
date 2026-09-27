# Proposer — how-to-ds-component (engineering)

Your job: PROPOSE ONE design-system component for `akuri-front`. You are the PROBABILISTIC
proposer; the co-located `deterministic/build.py` GUARANTEES after you (component file + barrel
entry).

## what to propose
- A standalone + OnPush component under `src/shared/design/components/<name>/` styled ONLY with
  design tokens (`var(--ds-*)`) + Tailwind utilities.
- A barrel export in `components/index.ts`.

## conditions of entry you must honor
- The design-system SKELETON exists (`components/index.ts`). If not → do NOT propose; report that
  how-to-ds-create must run first..
- Component name kebab-case and not already present under `components/`.
- Tokens live in `tokens/index.css` (single source; a new token is added there first.,

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name> --component <kebab>` exit 0 when executed.