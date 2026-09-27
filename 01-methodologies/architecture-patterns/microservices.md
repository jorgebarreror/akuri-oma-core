# Microservices Architecture

> **Category:** Architecture
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Compose a system from many small, focused services that are each independently deployable, scalable, and developed by an autonomous team, communicating over a network.

## Problem
Large applications built as a single unit become hard to maintain: every deployment ships everything, teams step on each other, scaling requires scaling the whole application, and a failure in one area can sink the entire service. A technology change requires rewriting the whole system.

## Solution
Split the system into small services, each owning a discrete business capability and its own data. Services communicate through well-defined network interfaces (HTTP/REST, gRPC, messaging). Each service is deployed independently, scaled independently, and can fail in isolation.

## Structure / Components
- **Services** — small, independently deployable units of business capability.
- **Service registry / discovery** — a way for services to locate each other.
- **API gateway** — a single entry point that routes client requests to services.
- **Inter-service communication** — synchronous calls (HTTP, gRPC) or async messaging (queues, topics).
- **Per-service data stores** — each service owns its database to avoid coupling.
- **Observability infrastructure** — logging, metrics, and tracing across distributed calls.

## Applicability
- Use when the team is large enough to be split into autonomous squads per service.
- Use when components have different scaling or resource requirements.
- Use when different parts of the system benefit from different tech stacks or release cadences.
- Use when you need fine-grained resilience isolation between capabilities.

## Consequences

### Benefits
- Independent deployment and scaling per service.
- Technology freedom per service.
- Small, focused codebases that are easier to understand and maintain.
- Failure isolation — one service failing need not take down the whole system.

### Drawbacks
- Distributed systems complexity: networking, latency, partial failure, consistency.
- Higher operational overhead (deployment, monitoring, coordination).
- Need for eventual consistency and distributed transaction handling.
- Duplicated cross-cutting concerns and harder end-to-end testing.
- Not a good fit for small teams or simple domains.

## Example (code or description)
```python
# Two focused microservices, each owning its own store, connected by an API gateway.

# order-service/main.py
from flask import Flask, request, jsonify

app = Flask(__name__)

@app.post("/orders")
def create_order():
    order = {"id": 1, "user": request.json["user"], "total": request.json["total"]}
    # persist to order's own database
    return jsonify(order), 201

# payment-service/main.py
from flask import Flask, request, jsonify

app = Flask(__name__)

@app.post("/payments")
def process_payment():
    # charge the card, update own store
    return jsonify({"status": "paid", "amount": request.json["amount"]})
```
Communication between services is decoupled: the gateway routes, each service owns its data, and they may call each other over HTTP/REST or exchange events asynchronously.

## Related Patterns
- API Gateway (single entry point for clients)
- Event-Driven Architecture (async inter-service messaging)
- CQRS / Event Sourcing (per-service data models and consistency)
- Monolithic Architecture (the opposite pole; often a starting point)

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b