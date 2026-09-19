# Rules — The Conceptual Rules

> File: 04-rules/README.md · Level: L1 · Area: A1

The conceptual rules of the methodology: one compact document per rule. Each rule
states its scope and its normative statements (MUST / MUST NOT / MAY), as a
descriptive document that explains the rule — nothing more.

The mechanical guarantee of a rule (the proposer and the deterministic checker) is
NOT here. It is implemented in A2, per project, where the rule is applied.
A1 only defines the rules; A2 builds and runs their gates.

en: A rule is a single document; its implementation lives in A2. | es: Una regla es un solo documento; su implementación vive en A2.

## Rules

| Rule | File | Summary |
|------|------|---------|
| Everything in English | `language.md` | code, comments, and docs in English; bilingual text only as `en: | es:` |
| One Module at a Time | `one-module-at-a-time.md` | module operations run serially, never interleaved |
| Agent Builds, the Human Runs | `agent-builds-human-runs.md` | the agent verifies at compile/build; the human runs the app |
| Explicit Declaration Beats Heuristics | `explicit-beats-heuristic.md` | classifications are declared, never inferred |