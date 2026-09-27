# Monolithic Architecture

> **Category:** Architecture
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Build a system as a single deployable unit in which all components — UI, business logic, and data access — are packaged and run together as one application.

## Problem
Some problems with distributing an application (network latency, partial failure, eventual consistency, operational overhead) make the simplest deployment model attractive: everything in one codebase, one build, one deployable artifact that runs end to end.

## Solution
Keep all functionality in a single application and a single deployment unit. Modules can still be internally layered and well-structured, but they share one process, one configuration, and one release lifecycle. The monolith is deployed as a whole; scaling typically means running one or more copies of the entire application.

## Structure / Components
- **Single codebase** — one repository and one application covering all capabilities.
- **Single deployable artifact** — one build (e.g., one jar/war/binary/container) released together.
- **Shared process and data** — all modules run in one process and often share one database.
- **Internal module boundaries** — optional layering or packaging that keeps the monolith maintainable.
- **One pipeline** — one build, test, and deployment pipeline.

## Applicability
- Use when the system or team is small and speed of development outweighs scaling concerns.
- Use when a distributed architecture would add more complexity than it removes.
- Use as a deliberate first step before extracting microservices (a "modular monolith").
- Use when transactional integrity across all functionality matters most.

## Consequences

### Benefits
- Simple to develop, test, build, and deploy — one artifact end to end.
- A single transaction and consistency boundary across all features.
- Easy to debug and observe locally; no distributed-tracing complexity.
- Lower operational infrastructure and coordination cost.

### Drawbacks
- Every change means redeploying everything.
- Scaling requires scaling the whole application, even for hot spots.
- Teams must coordinate tightly; a failure can take down all features.
- Codebase tends to grow and resist change; adoption of new tech requires large rewrites.
- No per-component failure isolation.

## Example (code or description)
A typical monolith is one application covering several capabilities. Describing it structurally, all of these live in a single deployable unit:
```text
webapp/                     # one artifact, e.g. one Python package / one container
  web/          # HTTP layer (controllers, templates)
  services/     # business logic (ordering, inventory, billing)
  domain/       # entities and rules
  infra/        # database access and external clients
  models.py     # often one shared database/schema
# deploy:  python app.py   -> runs the WHOLE system as one process
```
Regardless of internal layering, the entire application ships and runs as a single unit — there are no separately deployable services.

## Related Patterns
- Microservices (the distributed counterpart; often extracted from a monolith)
- Layered Architecture (maintains structure inside a monolith)
- Modular Monolith (a disciplined monolith with strong module boundaries)

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b