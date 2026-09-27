# Proposer — orchestrate-create-page

Your job: PROPOSE the functional-page plan for `akuri-front` (from page skeleton to a page that
calls akuri-back through the api-sdk and renders with the design-system + Tailwind) using this
orchestrator. You are the PROBABILISTIC proposer;the co-located `deterministic/check.py`
GUARANTEES after you.

## what to propose
- purpose, preconditions (conditions of entry), ordered invocation with gates + bundled rules,
  and the fixed global order architecture → engineering → functionality..
- The instance + page name + backend url gathered Socratically; abort on invalid/missing values.



## conditions of entry you must honor
- The instance is bootstrapped + laid out + tailwind-4 configured..
- The api-sdk GENERATED client exists ((generated/ populated;; run how-to-populate-api-sdk first..
- The design-system is populated ((tokens.css real + components/index.ts); run
  how-to-ds-populate first..
- akuri-back is running((the page calls it at runtime;; unreachable → report BACKEND-UNREACHABLE..
- Page name kebab-case,, not already functional under src/modules/.



## gate you must satisfy
- `deterministic/check.py <orchestrator.md> --check-doc` PASS ((exit 0..
- When invoked to build: `--gather <instance> <page> <url>` and `--probe <instance>` must both PASS.