---
file: api-gateway.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: API_GATEWAY
summary: Provide a single, uniform entry point that receives all client requests and routes them to the appropriate backend services, consolidating cross-cutting conc...
category: Architecture
---

# API Gateway

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Provide a single, uniform entry point that receives all client requests and routes them to the appropriate backend services, consolidating cross-cutting concerns such as authentication, rate limiting, and aggregation.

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

WRITE INFO: When clients talk directly to many backend services, each client must know every service's address, protocol, and error semantics; security, rate limiting, and logging are duplicated per service or per client; and the service topology leaks to the outside world. Moving or renaming a service breaks every direct client.

### SECTION 02-SOLUTION

WRITE INFO: Introduce an API gateway as the sole front door to the system. Clients send all requests to the gateway, which authenticates them, applies policies (rate limits, quotas), routes to the right backend service, and optionally aggregates or transforms responses. Backend services become invisible and independently changeable behind the gateway.

### SECTION 03-STRUCTURE

WRITE INFO: - **Gateway** — the single entry point that receives all client traffic.
- **Routing rules** — map inbound paths/requests to backend services.
- **Authentication / authorization** — verified once at the edge.
- **Cross-cutting policies** — rate limiting, quotas, logging, caching, request transformation.
- **Response aggregation (optional)** — combines multiple service responses into one payload.
- **Backend services** — the internal systems the gateway forwards to (microservices, serverless functions, monolith).

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when multiple backend services share a single client surface.
- Use when you want centralized security, rate limiting, and observability for all traffic.
- Use in microservices or serverless systems to hide service topology.
- Use when clients would otherwise need to aggregate multiple service responses themselves.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
# Minimal conceptual gateway: one entry point dispatching to services.
ROUTES = {
    "/api/orders":   "orders-service",
    "/api/users":    "users-service",
    "/api/payments": "payments-service",
}

def gateway_handler(request):
    if not authenticate(request):                 # edge auth done ONCE
        return 401
    if not rate_limited(request):                 # cross-cutting policy
        return 429
    service = ROUTES[request.path]                # route by request path
    resp = forward_to(service, request)           # internal call
    return resp
```
Clients only ever call the gateway; the gateway enforces auth and rate limits once and routes each request to the correct internal service.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- A single address, contract, and policy surface for clients.
- Centralized authentication, authorization, rate limiting, and logging.
- Hides service topology — backends can move and change without affecting clients.
- Where supported, reduces round trips by aggregating responses.

### Drawbacks
- A performance bottleneck and single point of failure (requires redundancy).
- Adds a layer of configuration and potential vendor lock-in.
- Risk of becoming a "fat gateway" cramming logic and aggregation.
- Extra hop and latency for every request.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - Microservices (gateway fronts a distributed service landscape)
- Serverless (gateway typically routes HTTP requests to FaaS functions)
- Layered Architecture (gateway acts as an entry point to the system)
- Event-Driven Architecture (gateway handles the synchronous request path)

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
