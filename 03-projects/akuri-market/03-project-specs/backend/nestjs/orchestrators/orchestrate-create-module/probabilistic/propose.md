# Proposer — orchestrate-create-module

Your job: PROPOSE the scaffold+populate plan for a single OMA NestJS module (A3) using this
orchestrator. You are the PROBABILISTIC proposer; the co-located `deterministic/check.py`
GUARANTEES after you — and, when invoked, verifies the INSTANCE + MODULE NAME inequívocamente,
the supradomain, idempotence, and the CLI.

## the two required identities (assert these first, never skip)
- **`--instance`** — which NestJS instance (A3) gets the module. MUST resolve to a real, bootable
  path. Known: `akuri-back` (sandbox) / `akuri-market-backend`. An unknown/absent instance → FAIL.
- **`--module-name`** — the kebab-case module name. MUST be kebab and NOT already exist at
  `src/modules/<supradomain>/<name>/`. Non-kebab / existing → FAIL.

## what to propose
- purpose, preconditions, ordered invocation with gates + bundled rules, and the fixed global gate
  order architecture → engineering → functionality.
- Both how-tos: how-to-create-module (scaffold skeleton) then how-to-create-entity + endpoint
  chain when the mode is with-principal-entity.

## conditions of entry you must honor
- Instance resolves to a bootable A3 path (exists + src/main.ts). Module name kebab + not present.
- Nest CLI resolves. Supradomain is ONE of the 9. Scope maps to a declared feature.

## gate you must satisfy
- `deterministic/check.py <orchestrator.md> --instance <name> --module-name <kebab>
  [--supradomain <g>]` PASS (exit 0).