---
file: dependency-injection.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: DEPENDENCY_INJECTION
summary: Decouple the creation of components from their use by having dependencies injected into a component from outside, rather than being instantiated inside it — ...
category: Architecture
---

# Dependency Injection

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Decouple the creation of components from their use by having dependencies injected into a component from outside, rather than being instantiated inside it — an application of Inversion of Control (IoC).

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

WRITE INFO: When a component constructs its own dependencies (e.g., a service creating a concrete repository with `new`), it becomes tightly coupled to their concrete types and configuration. This makes the component hard to test in isolation, hard to reuse with alternative implementations, and brittle to change.

### SECTION 02-SOLUTION

WRITE INFO: A component declares what collaborators it needs (usually via constructor parameters) but does not create them. A composition root or injection container builds and supplies the concrete implementations, wiring the object graph at startup. A component remains free of how its dependencies are constructed.

### SECTION 03-STRUCTURE

WRITE INFO: - **Client / dependent component** — the consumer that receives its dependencies.
- **Dependency interface/abstraction** — the type the client depends on, not a concrete class.
- **Concrete dependency** — an actual implementation, chosen and supplied from outside.
- **Injector / container** — the wiring mechanism (constructor, setter, or a DI framework) that provides dependencies.
- **Composition root** — the single spot where the object graph is assembled.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when components must be testable with fakes or mocks.
- Use when you want to swap implementations (repositories, clients, services) without editing consumers.
- Use when you want to centralize configuration and object construction.
- Use with interfaces/abstractions, not concrete types, to realize its value.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
# WITHOUT DI — consumer builds its own dependency (tightly coupled)
class OrderProcessor:
    def __init__(self):
        self.repo = PostgresOrderRepository()      # hard-coded concrete type

# WITH DI — dependency is injected, decoupled from creation
class OrderProcessor:
    def __init__(self, repo: OrderRepository):     # depends on the abstraction
        self.repo = repo

# Composition root wires it once
def build_processor(env: str) -> OrderProcessor:
    repo = PostgresOrderRepository() if env == "prod" else InMemoryOrderRepository()
    return OrderProcessor(repo)

# In tests, inject a fake instead:
class FakeOrderRepository(OrderRepository):
    ...
processor = OrderProcessor(FakeOrderRepository())
```
`OrderProcessor` never creates a repository; it only declares it needs one, and the composition root supplies the concrete instance.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Loose coupling between components; code depends on abstractions.
- High testability — dependencies can be freely replaced.
- Promotes the Liskov and Dependency Inversion principles.
- Centralized, explicit configuration of the system's wiring.

### Drawbacks
- Indirection makes control flow harder to trace for newcomers.
- Container-based wiring can hide the object graph and slow startup.
- Overuse leads to many small interfaces and configuration-heavy code.
- Misuse can obscure who depends on what.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - Repository (a dependency typically injected into services)
- Service Layer (services receive their collaborators via DI)
- Inversion of Control (the broader principle DI realizes)
- Layered Architecture (DI plugs infrastructure implementations behind abstract interfaces)

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
