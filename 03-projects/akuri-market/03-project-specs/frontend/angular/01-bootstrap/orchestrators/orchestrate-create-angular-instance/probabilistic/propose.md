# Proposer — orchestrate-create-angular-instance

Your job: PROPOSE the bootstrap plan for a new working Angular workspace (`akuri-front`) in A3
using this orchestrator. You are the PROBABILISTIC proposer; the co-located
`deterministic/check.py` GUARANTEES after you — and, when invoked, VERIFIES the Angular CLI is
actually present and validates the gathered conditions of entry.

## what to propose
- purpose, preconditions (conditions of entry), ordered invocation with gates + bundled rules,
  and the fixed global order architecture → engineering → functionality.
- The CLI-verification contract is part of the preconditions: the check asserts an Angular CLI
  resolves before any scaffold step runs.
- The Socratic negotiation: ask instance name (`akuri-front`), style (`css` only), backend
  OpenAPI base URL (`http://localhost:3000/api-json`), target root (monorepo root). Abort on
  invalid/missing values.

## conditions of entry you must honor
- An Angular CLI is present (global / repo-local / npx --no-install). If absent, DO NOT propose
  to scaffold — report CLI-MISSING and suggest `npm i -D @angular/cli`.
- Target monorepo exists · `akuri-front/` not already bootstrapped · node + a package manager
  present · akuri-back reachable at the OpenAPI URL (for the api-sdk step) · scope agreed.

## gate you must satisfy
- `deterministic/check.py <orchestrator.md> --check-doc` PASS (exit 0) for the document.
- When invoked to build: `deterministic/check.py <orchestrator.md>` (live CLI probe) and
  `deterministic/check.py <orchestrator.md> --gather <name> <style> <url>` (sufficiency test)
  must both PASS.