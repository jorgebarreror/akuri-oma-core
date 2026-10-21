---
file: hexagonal.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: HEXAGONAL
summary: Isolate the application core (domain/business logic) from external actors (UI, databases, external services) by connecting them through ports (interfaces) an...
category: Architecture
---

# Hexagonal Architecture (Ports & Adapters / Clean Architecture)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Isolate the application core (domain/business logic) from external actors (UI, databases, external services) by connecting them through ports (interfaces) and adapters. The core depends only on ports — abstract contracts — never on concrete infrastructure. This makes the core testable in isolation and interchangeable with respect to the technologies on its boundary.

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

WRITE INFO: Business logic tends to become entangled with infrastructure concerns (HTTP frameworks, ORMs, message brokers, filesystems). When the core and the delivery mechanism are coupled, the domain is hard to test, hard to evolve, and tightly bound to a given technology stack — swapping a database or exposing a new transport becomes a rewrite of core code rather than an additive change.

### SECTION 02-SOLUTION

WRITE INFO: Separate the application into a central core and a surrounding boundary:
- The **core** contains domain models, use cases, and business rules. It declares the contracts it needs as **ports** — interfaces for inbound operations (commands, queries) and outbound operations (persistence, external calls).
- **Adapters** implement those ports. On the left (driving) side, adapters (REST controllers, CLI, message consumers) translate external input into calls into the core. On the right (driven) side, adapters (repositories, HTTP clients, queue publishers) translate core requests into the concrete external system.
- The dependency rule points inward: adapters depend on ports, ports depend on the core, and the core depends on nothing external.

### SECTION 03-STRUCTURE

WRITE INFO: - **Application Core:** pure domain logic and use case orchestration, free of any framework or I/O concern.
- **Port (inbound / driving):** an interface through which the outside world invokes the core (e.g. a command or query API).
- **Port (outbound / driven):** an interface the core invokes to reach the outside world (e.g. persistence, messaging, e-mail).
- **Adapter (driving):** an implementation that receives input from an actor and calls a driving port (e.g. HTTP controller, console command).
- **Adapter (driven):** an implementation of a driven port that talks to a concrete system (e.g. SQL repository, REST client).
- **Dependency Inversion:** both adapters and ports depend on the core abstractions, never the reverse.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when you want the business/domain logic to be the center of the application rather than the framework.
- Use when the same core must be exposed through multiple interfaces (web, CLI, message queue, tests).
- Use when you anticipate replacing infrastructure (database, message broker, HTTP framework) without touching the domain.
- Use when you want fast, isolated unit tests that exercise business rules without a database or network.
- Use for long-lived applications where infrastructure decisions are "details" that should remain swappable.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
"""Hexagonal / ports-and-adapters sketch using only the standard library."""

# --- Core: domain logic, depends only on ports ---
class OrderService:
    def __init__(self, events: "EventPublisher"):
        self._events = events

    def place_order(self, order_id: str, amount: int) -> str:
        if amount <= 0:
            raise ValueError("order amount must be positive")
        order = f"order:{order_id}"
        self._events.publish("order_placed", {"id": order_id, "amount": amount})
        return order

# --- Ports (abstract contracts) ---
class EventPublisher:
    """Driven port: how the core reaches external integrations."""
    def publish(self, topic: str, payload: dict) -> None:
        raise NotImplementedError

# --- Driven adapter: concrete infrastructure implements the port ---
class ConsoleEventPublisher(EventPublisher):
    def publish(self, topic: str, payload: dict) -> None:
        print(f"[{topic}] {payload}")

# --- Driving adapter: translates external input into a core call ---
class HttpController:
    def __init__(self, service: OrderService):
        self._service = service

    def post_order(self, json_body: dict) -> int:
        self._service.place_order(json_body["id"], json_body["amount"])
        return 201

# Usage: wire concrete adapters onto the ports, run the core through them.
publisher = ConsoleEventPublisher()
service = OrderService(publisher)
app = HttpController(service)
print(app.post_order({"id": "A-1", "amount": 42}))
```
This short example reflects the core pattern: `OrderService` knows only the `EventPublisher` port, the controller (driving adapter) funnels HTTP input into the core, and `ConsoleEventPublisher` (driven adapter) carries the published event to a concrete sink.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Core is framework-agnostic and remains fully unit-testable in isolation.
- Infrastructure is swappable: adapters can be replaced without altering business logic.
- Clean separation of concerns improves maintainability and readability.
- Multiple clients/transports can share one domain core.
- New integrations are additive — add an adapter, do not modify the core.

### Drawbacks
- Higher initial complexity and indirection (more interfaces, more classes).
- Risk of over-engineering when the boundaries are simple or unlikely to change.
- Requires discipline to keep the dependency rule intact; rule drift reintroduces coupling.
- More code and boilerplate for simple applications.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Dependency Injection:** the wiring mechanism used to supply concrete adapters to the core.
- **Repository:** a common driven adapter for persistence behind a port.
- **Service Layer:** an intermediate layer ordering use cases that the core often exposes as ports.
- **Transaction Outbox:** a driven adapter that publishes events reliably through an outbox table.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
