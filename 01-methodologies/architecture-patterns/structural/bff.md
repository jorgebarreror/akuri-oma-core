---
file: bff.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: BFF
summary: Provide a dedicated backend per client type (web, mobile, desktop) that aggregates data from multiple services and adapts it to that client's specific needs
category: Architecture
---

# Backend for Frontend (BFF)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Provide a dedicated backend per client type (web, mobile, desktop) that aggregates data from multiple services and adapts it to that client's specific needs. This lets the client make few (at most two) calls per screen instead of N+1, and decouples the frontend from service internals.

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

WRITE INFO: A single generic backend — or a direct service-per-consumer model — forces every client to make many round trips (N+1) to assemble one screen, pulling data across several services and transforming it each time. Different clients (mobile vs web) often need different shapes, volumes, and error semantics but share one API. This couples the frontend to backend/service internals and bakes each client's needs into a shared contract.

### SECTION 02-SOLUTION

WRITE INFO: Introduce a **Backend for Frontend**: one small, dedicated backend service per client type. Each BFF:
- **Aggregates** the data a single screen needs by calling the underlying product services and combining their responses.
- **Adapts** the payload to that specific client's contract (field shape, size, level of detail, error format).
- **Orchestrates** the calls on the server so the client issues few (ideally one) request per screen.
The BFF owns the negotiation with its client and shields the frontend from changes and combinations of upstream services. Because each client type has its own BFF, contracts evolve independently.

### SECTION 03-STRUCTURE

WRITE INFO: - **Client type (consumer):** the specific frontend (web app, mobile app, desktop, third-party) with its own requirements.
- **BFF service:** per-client backend that exposes client-shaped endpoints and calls upstream services, fonts with that client's API contract.
- **Upstream services / product APIs:** the underlying domain services whose data the BFF combines.
- **Aggregation logic:** server-side composition and transformation of downstream responses.
- **Client-specific contract:** the tailored schema, volume, and error model exposed by the BFF.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when different clients (web, mobile, desktop, partners) need different data shapes and granularity.
- Use when a client screen requires data from many services, causing N+1 round trips.
- Use when a generic, shared backend grows messy with client-specific endpoints.
- Use when you want the frontend team to own its mediating backend contract.
- Use when per-client evolution, security, or payload minimization matters.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
"""Backend for Frontend sketch using only the standard library."""

import json
import urllib.request

class OrderService:
    def get_orders(self, user_id):
        # Stand-in for a product service: {id: {"total": 99.0, "status": "shipped"}}
        return json.loads(self._fetch(f"/orders?user={user_id}"))

    def _fetch(self, _):  # avoids real network in this example
        return '[{"id": 1, "total": 99.0, "status": "shipped"}]'

class ProfileService:
    def get_profile(self, user_id):
        return {"name": "Ada", "customer_id": "C-42"}

class MobileBff:
    """Dedicated backend for the mobile client: one call = one screen of data."""
    def __init__(self, orders, profile):
        self._orders = orders
        self._profile = profile

    def home_screen(self, user_id):
        # Aggregate + adapt into the exact shape the mobile client needs.
        profile = self._profile.get_profile(user_id)
        return {
            "salutation": profile["name"],
            "order_count": len(self._orders.get_orders(user_id)),
        }

# Usage: the mobile client makes a single HTTP call and receives a ready-to-render screen.
bff = MobileBff(OrderService(), ProfileService())
screen = bff.home_screen("u-1")
print(screen)  # One response ("salutation", "order_count") from two services.
```
This sketch shows the BFF essence: a single client call fans out to multiple services server-side and returns one adapted, screen-ready payload instead of forcing N+1 client round trips.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Eliminates N+1 round trips: one (or few) calls per screen.
- Client-specific contracts keep payloads lean and shaped for each platform.
- Frontend is decoupled from upstream service internals and their changes.
- Independent evolution: each client's BFF changes without impacting others.
- Aggregation and transformation logic is centralized and testable server-side.

### Drawbacks
- Adds one (or more) additional backend services to build, deploy, and operate.
- Business logic can leak into the BFF if aggregation and transformation get too clever.
- Requires monitoring and duplication: multiple BFFs share similar orchestration concerns.
- Slightly increased latency unless aggregation is parallelized; must handle partial downstream failures.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **API Gateway:** a front-of-house mediator; a BFF is a specialized, per-client variant of the gateway idea.
- **Aggregator / Composite Service:** the server-side composition technique a BFF uses to combine downstream responses.
- **Adapter (Hexagonal):** a BFF acts as an adapter shaping backend capabilities to a client.
- **Facade:** a structural analogy — a simplified, unified interface over several subsystems.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
