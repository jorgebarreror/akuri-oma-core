# Rule — Explicit Declaration Beats Heuristics

> Level: L1 · Category: transversal · Scope: every semantic classification or normative attribute that a deterministic gate enforces.

What a thing IS is declared on the artifact it classifies; context, naming, and
structure are never authority. Heuristics propose; only the declaration authorizes.

- A classification that a deterministic gate enforces MUST be declared explicitly
  on the artifact it classifies (e.g. an `@akuri-class` marker on a schema type). — MUST
- A gate MUST NOT treat context, naming, or structural inference as the source of
  truth for such a classification; heuristics may only suggest, never authorize. — MUST NOT
- An artifact that requires a declaration and lacks it MUST fail the gate as
  undeclared — never silently classified. — MUST
- A proposer MAY use heuristics to suggest a classification, but the declaration
  MUST be written into the artifact before the gate passes. — MAY