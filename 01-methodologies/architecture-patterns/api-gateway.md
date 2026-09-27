# API Gateway

> **Category:** Architecture
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Provide a single, uniform entry point that receives all client requests and routes them to the appropriate backend services, consolidating cross-cutting concerns such as authentication, rate limiting, and aggregation.

## Problem
When clients talk directly to many backend services, each client must know every service's address, protocol, and error semantics; security, rate limiting, and logging are duplicated per service or per client; and the service topology leaks to the outside world. Moving or renaming a service breaks every direct client.

## Solution
Introduce an API gateway as the sole front door to the system. Clients send all requests to the gateway, which authenticates them, applies policies (rate limits, quotas), routes to the right backend service, and optionally aggregates or transforms responses. Backend services become invisible and independently changeable behind the gateway.

## Structure / Components
- **Gateway** — the single entry point that receives all client traffic.
- **Routing rules** — map inbound paths/requests to backend services.
- **Authentication / authorization** — verified once at the edge.
- **Cross-cutting policies** — rate limiting, quotas, logging, caching, request transformation.
- **Response aggregation (optional)** — combines multiple service responses into one payload.
- **Backend services** — the internal systems the gateway forwards to (microservices, serverless functions, monolith).

## Applicability
- Use when multiple backend services share a single client surface.
- Use when you want centralized security, rate limiting, and observability for all traffic.
- Use in microservices or serverless systems to hide service topology.
- Use when clients would otherwise need to aggregate multiple service responses themselves.

## Consequences

### Benefits
- A single address, contract, and policy surface for clients.
- Centralized authentication, authorization, rate limiting, and logging.
- Hides service topology — backends can move and change without affecting clients.
- Where supported, reduces round trips by aggregating responses.

### Drawbacks
- A performance bottleneck and single point of failure (requires redundancy).
- Adds a layer of configuration and potential vendor lock-in.
- Risk of becoming a "fat gateway" cramming logic and aggregation.
- Extra hop and latency for every request.

## Example (code or description)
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

## Related Patterns
- Microservices (gateway fronts a distributed service landscape)
- Serverless (gateway typically routes HTTP requests to FaaS functions)
- Layered Architecture (gateway acts as an entry point to the system)
- Event-Driven Architecture (gateway handles the synchronous request path)

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b