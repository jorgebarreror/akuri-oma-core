# Glossary - engineering-tool

> File: 03-definitions/engineering-tool.md
> Tier: tech-neutral. One term, one file.

## Definition

- **engineering-tool** - a capability the system itself uses to build or verify, distinct
  from the product technologies declared in the tech-stack: an MCP server, a memory system,
  a code-intelligence engine, a CLI, or an agent surface. It is cross-project engineering
  infrastructure, not a product element.
- Each engineering tool is declared per project under `04-engineering-tools/` (A2) with its
  interface and config location, and its declaration MUST match the real environment
  ("declared = built", L1 rule 9): the interface binary exists and the config location
  actually declares the tool.
- Engineering tools are the arena where engineering happens (memory, code intelligence,
  agent surfaces); they are NOT the product's persistence/backend/frontend technologies
  (those belong to the tech-stack, L3).
- See `02-how-to/how-to-write-a-engineering-tool/` (the form-mechanism that produces the
  declaration) and `01-principles/01-metamodel.md` §5 (the A1..A3 arenas).