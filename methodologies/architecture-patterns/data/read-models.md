---
file: read-models.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: READ_MODELS
summary: Serve heavy read paths — search, lists, feeds, and detail screens — from purpose-built, denormalized read-only projections rather than hitting the canonical ...
category: Architecture
---

# CQRS Read Models / Projection / Denormalized Read Views

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Serve heavy read paths — search, lists, feeds, and detail screens — from purpose-built, denormalized read-only projections rather than hitting the canonical write schema with N+1 queries and expensive joins.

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

WRITE INFO: Read-heavy systems make the write-optimized canonical schema do double duty as the query schema. As a system grows, reading a single screen requires dozens of related-row lookups and multi-table joins that are slow, hard to index for specific query shapes, and disproportionately costly at read volume. Query patterns differ wildly from write patterns: a feed should return pre-joined, pre-shaped rows in one cheap fetch, but asking the normalized store for it means repeated sub-queries and aggregation. The canonical schema is optimized for enforcing integrity and avoiding duplicate data on write, not for answering the many different, decomposition-optimized questions that reads ask. The result is latency, database load, and code that spreads query logic across the application.

### SECTION 02-SOLUTION

WRITE INFO: Split the data access model along the read side into materialized, denormalized read models (projections). Writes continue through the canonical, normal-form schema where integrity is enforced. Separately, denormalized read views are maintained — documents, rows, or indices that are shaped and pre-joined exactly for how they will be consumed (search indices, feed rows, dashboard tiles, profile snapshots). These projections are kept in sync with the source of truth by reacting to events published whenever the authoritative state changes: each projection handler consumes relevant events and rebuilds or updates its slice of data. Read requests are served solely from these projections, so they avoid N+1 queries and joins entirely. Projections may lag slightly (eventual consistency); the application decides whether each read can tolerate that lag.

### SECTION 03-STRUCTURE

WRITE INFO: - **Canonical / write model** — the normalized, integrity-enforcing store that remains the source of truth for writes.
- **Domain events** — change notifications emitted whenever the authoritative state is created or modified.
- **Projection handlers / subscribers** — components that consume relevant events and update their read model in response (append, update, or rebuild entries).
- **Read model / projection store** — denormalized, read-optimized storage (documents, search indices, pre-joined tables) queried at request time.
- **Read query API** — the surface (repository, query service, index query) that serves read requests straight from the projection.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use this when a system is read-heavy and the canonical schema cannot answer queries without many joins or N+1 lookups.
- Use this when different screens/consumers each need their own tailored view (feed, search, aggregates, dashboards).
- Use this alongside CQRS, event sourcing, or an outbox to derive projections from a stream of domain events.
- Use this when reads have strict latency/elasticity requirements independent of write throughput.
- Do not pay the denormalization complexity for trivial, low-read workloads where the canonical schema is already sufficient.

### SECTION 05-EXAMPLE

WRITE INFO: A minimal projection built from a stream of domain events using the standard library. Writes mutate a canonical table; a projection handler folds each event into a denormalized read view.

```python
# canonical write state (source of truth)
orders = {"o1": {"user": "alice", "amount": 120, "status": "open"}}

# read model state: denormalized per-user view
user_views = {}

def apply_event(event, view_state):
    # simple fold: update the read view from a single domain event
    if event["type"] == "order_created":
        view_state.setdefault(event["user"], []).append(
            {"order_id": event["order_id"], "amount": event["amount"]})
    elif event["type"] == "order_paid":
        for entry in view_state.get(event["user"], []):
            if entry["order_id"] == event["order_id"]:
                entry["status"] = "paid"

# app emits an event whenever canonical state changes
def create_order(user, amount):
    oid = "o" + str(len(orders) + 1)
    orders[oid] = {"user": user, "amount": amount, "status": "open"}
    apply_event({"type": "order_created", "order_id": oid, "user": user,
                 "amount": amount}, user_views)

def mark_paid(oid):
    orders[oid]["status"] = "paid"
    apply_event({"type": "order_paid", "order_id": oid,
                 "user": orders[oid]["user"]}, user_views)

# simulate writes + event-driven projection updates
create_order("alice", 120)
create_order("bob", 80)
mark_paid("o1")

# reads hit the projection, not the canonical store + joins
print(user_views["alice"])
# [{'order_id': 'o1', 'amount': 120, 'status': 'paid'}]
```

In practice the event stream and projection store are events (via event sourcing/outbox) applied asynchronously into a document or search store, but the core idea — writes on canonical state, reads on an event-maintained, pre-joined view — is identical.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Reads become fast single-fetch lookups; heavy joins and N+1 queries move into an offline build step.
- Read and write sides scale and are tuned independently (separate stores, indices, caching).
- Query models are shaped per consumer, simplifying read-handler code and reducing database load.
- Frees the canonical write schema to stay clean and normal-form.

### Drawbacks
- Denormalized data is duplicated; the read model can drift from the source of truth (eventual consistency).
- Adds projection logic, event plumbing, and replay/repair tooling to build and rebuild read models.
- Introduces write amplification and additional storage/infrastructure to operate.
- Projection lag must be consciously accepted, and rebuilding a read model from history must be possible.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **CQRS** — read models are the read half of command/query separation.
- **Event Sourcing** — projections are the canonical way to derive read views from the event log.
- **Transaction Outbox** — guarantees events that feed projections are published reliably with the write transaction.
- **Event-Driven architecture** — the wiring that delivers change events to projection handlers.
- **Repository** — a bounded data access abstraction that can encapsulate a read model behind a simple interface.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
