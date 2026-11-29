---
file: monolith.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: MONOLITH
summary: Build a system as a single deployable unit in which all components — UI, business logic, and data access — are packaged and run together as one application.
category: Architecture
---

# Monolithic Architecture

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Build a system as a single deployable unit in which all components — UI, business logic, and data access — are packaged and run together as one application.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY-AGNOSTIC (L3, A2).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here; see `../../architecture-patterns/`.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here; see `../../design-patterns/`.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-PATTERN

### SECTION 01-PROBLEM

WRITE INFO: Some problems with distributing an application (network latency, partial failure, eventual consistency, operational overhead) make the simplest deployment model attractive: everything in one codebase, one build, one deployable artifact that runs end to end.

### SECTION 02-SOLUTION

WRITE INFO: Keep all functionality in a single application and a single deployment unit. Modules can still be internally layered and well-structured, but they share one process, one configuration, and one release lifecycle. The monolith is deployed as a whole; scaling typically means running one or more copies of the entire application.

### SECTION 03-STRUCTURE

WRITE INFO: - **Single codebase** — one repository and one application covering all capabilities.
- **Single deployable artifact** — one build (e.g., one jar/war/binary/container) released together.
- **Shared process and data** — all modules run in one process and often share one database.
- **Internal module boundaries** — optional layering or packaging that keeps the monolith maintainable.
- **One pipeline** — one build, test, and deployment pipeline.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when the system or team is small and speed of development outweighs scaling concerns.
- Use when a distributed architecture would add more complexity than it removes.
- Use as a deliberate first step before extracting microservices (a "modular monolith").
- Use when transactional integrity across all functionality matters most.

### SECTION 05-EXAMPLE

WRITE INFO: A typical monolith is one application covering several capabilities. Describing it structurally, all of these live in a single deployable unit:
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

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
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

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - Microservices (the distributed counterpart; often extracted from a monolith)
- Layered Architecture (maintains structure inside a monolith)
- Modular Monolith (a disciplined monolith with strong module boundaries)

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
