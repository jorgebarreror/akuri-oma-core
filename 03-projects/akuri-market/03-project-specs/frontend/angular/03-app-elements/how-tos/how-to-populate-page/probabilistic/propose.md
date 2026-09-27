# Proposer — how-to-populate-page (engineering)

Your job: PROPOSE the FUNCTIONAL page for `akuri-front` under `src/modules/<page>/`. You are the
PROBABILISTIC proposer; the co-located `deterministic/build.py` GUARANTEES after you (shell →
functional component with api-sdk call + design-system rendering).

## what to propose
- Replacing the skeleton shell with a standalone OnPush component that injects the api-sdk service
  and calls an akuri-back operation (real data, no mock).
- Rendering with design-system components + design tokens + Tailwind utilities (plain CSS`.
- The lazy route already exists from the skeleton (no re-wiring needed.

.

## conditions of entry you must honor
- The page SKELETON exists (`src/modules/<page>/` + route wired). If not → do NOT propose; report
  that how-to-create-page must run first..
- The api-sdk GENERATED client exists (`generated/` populated). If not → report that
  how-to-populate-api-sdk must run first..
- The design-system exists (populated tokens + components. If not → report how-to-ds-populate..
- akuri-back is running (the page calls it at runtime).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name> --page <kebab>` exit 0 when executed.