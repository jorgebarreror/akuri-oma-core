# How-To — Create Ports & Adapters

> File: 03-project-specs/backend/nestjs/how-tos/how-to-create-ports-adapters/how-to-create-ports-adapters.md
> Constructs: `domain/ports/{entity}.port.ts` (Symbol-token) + `infrastructure/<adapter>` to Data Connect.

## preconditions (ALL must hold — else this does NOT run)
- A use-case that depends on the port exists (or is being created). — MUST
- The Data Connect (persistence.dataconnect) instance exists in A3. — MUST

## steps
1. Declare the **port** in `domain/ports/` with a Symbol token — the contract the domain depends on.
2. Implement the **adapter** in `infrastructure/` using Data Connect (queries/mutations), mapping to/from DTOs.
3. Neither a domain entity nor a use-case ever touches Data Connect directly (rule domain-pure).

## gate — engineering (connection-checker)
The port is wired to exactly one adapter; the use-case depends ONLY on the port (no dependency on the adapter); no dangling reference. PASS exit 0 / FAIL 1.