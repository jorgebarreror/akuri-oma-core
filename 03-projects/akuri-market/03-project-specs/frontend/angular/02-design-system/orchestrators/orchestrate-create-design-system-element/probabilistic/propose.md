# Proposer — orchestrate-create-design-system-element

Your job: PROPOSE the engineering plan for ONE design-system element of `akuri-front` (token,
component, layout primitive, or fonts) using this orchestrator. You are the PROBABILISTIC
proposer; the co-located `deterministic/check.py` GUARANTEES after you.

## what to propose
- purpose, preconditions (conditions of entry), ordered invocation with gates + bundled rules,
  and the fixed global order architecture → engineering → functionality.
- The element scope + name (and token domain / layout kind when applicable) are gathered
  Socratically; abort on invalid/missing values.

## conditions of entry you must honor
- The instance is bootstrapped + laid out + tailwind-4 configured.
- The design-system SKELETON exists (tokens/index.css + components/layout/index.ts + components/index.ts
  from how-to-ds-create).
- Scope valid: token | component | layout | fonts. Names use the universal `ds-` prefix, are
  kebab-case, and are NOT already present. Token domains and layout kinds come from the declared
  lists. Tokens are semantic, domain-separated, contrast-paired; no hardcoded styling; layout is
  outside-in.

## gate you must satisfy
- `deterministic/check.py <orchestrator.md> --check-doc` PASS (exit 0).
- When invoked to build: `--gather <instance> <scope> <name> [<domain|kind>]` and
  `--probe <instance>` must both PASS.