# Proposer — orchestrate-create-layout

Your job: PROPOSE the layout-adjustment plan for `akuri-front` (add/remove a canonical folder)
using this orchestrator. You are the PROBABILISTIC proposer; the co-located
`deterministic/check.py` GUARANTEES after you.

## what to propose
- purpose, preconditions (conditions of entry), ordered invocation with gates + bundled rules,
  and the fixed global order architecture → engineering → functionality.
- The instance + action (add|remove) + relpath (under core/modules/shared) gathered Socratically;
  abort on invalid/missing values.

## conditions of entry you must honor
- The instance is bootstrapped + laid out.
- The relpath is in scope: core/modules/shared — NEVER shared/design nor shared/api-sdk (they
  have their own how-tos/orchestrators per element).
- Folder name kebab-case; no speculative folders (rule 10: only when a page/feature needs it).

## gate you must satisfy
- `deterministic/check.py <orchestrator.md> --check-doc` PASS (exit 0).
- When invoked to build: `--gather <instance> <action> <relpath>` and `--probe <instance>`
  must both PASS.