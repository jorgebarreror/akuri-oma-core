---
file: event-driven.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: EVENT_DRIVEN
summary: Decouple system components by making them communicate through events — state changes published to the system — rather than direct synchronous calls, so produ...
category: Architecture
---

# Event-Driven Architecture

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Decouple system components by making them communicate through events — state changes published to the system — rather than direct synchronous calls, so producers and consumers evolve independently.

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

WRITE INFO: Direct, synchronous point-to-point coupling between components makes the system brittle: adding a new consumer requires changing the producer, high call rates propagate load and latency, and the failure of one component can block others that depend on it.

### SECTION 02-SOLUTION

WRITE INFO: Producers publish event messages to an event broker or bus. Interested components subscribe to relevant event types and react asynchronously. Producers do not know who the consumers are, enabling loose coupling, asynchronous processing, and independent scaling.

### SECTION 03-STRUCTURE

WRITE INFO: - **Event** — a record that something happened (order placed, user registered), typically immutable.
- **Producer (publisher)** — components that emit events when their state changes.
- **Event broker / bus** — the transport (Kafka, RabbitMQ, SNS) that carries and routes events.
- **Consumer (subscriber)** — components that listen for events and react.
- **Event schema/contract** — the shared, versioned format producers and consumers agree on.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when components should react to changes without knowing about each other.
- Use when you want asynchronous, non-blocking processing.
- Use when load is bursty and consumers need to buffer or back-pressure independently.
- Use when you need to extend a system by adding new listeners without modifying producers.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
from dataclasses import dataclass
from datetime import datetime

@dataclass
class OrderPlaced:
    order_id: int
    at: datetime = datetime.utcnow()

# Producer — emits an event, knows nothing about consumers
def place_order(bus, order):
    # ... validate and persist the order ...
    bus.publish(OrderPlaced(order_id=order.id))

# Consumer A — reacts independently
def on_graph(v: OrderPlaced):
    ...  # async subscribed via broker; runs in its own process

# Consumer B — subscribes to the same event without the producer knowing
def on_ledger(v: OrderPlaced):
    ...
```
Each consumer registers with the broker (e.g., Kafka topic `order.placed`) and processes events at its own pace, in its own process, on its own schedule.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Loose coupling: producers and consumers are unaware of each other.
- High scalability and responsiveness from asynchronous processing.
- Easy to add new functionality by adding new consumers.
- Natural fit for real-time and streaming use cases.

### Drawbacks
- Eventual consistency; harder to reason about the system as a whole.
- Events can get lost, duplicated, or delivered out of order — handling is non-trivial.
- Debugging distributed event flows is difficult without good tracing.
- Requires careful schema versioning and governance as contracts evolve.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - Event Sourcing (persisting state changes as an event log)
- CQRS (splitting read/write on the basis of events)
- Microservices (event-driven messaging decouples services)
- API Gateway (the synchronous entry point complement to async events)

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
