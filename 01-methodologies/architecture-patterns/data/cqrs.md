---
file: cqrs.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: CQRS
summary: Separate the operations that change state (commands/writes) from the operations that read state (queries/reads), giving each its own model, code path, and of...
category: Architecture
---

# CQRS — Command Query Responsibility Segregation

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Separate the operations that change state (commands/writes) from the operations that read state (queries/reads), giving each its own model, code path, and often its own data store optimization.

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

WRITE INFO: A single model used for both reads and writes is a compromise: reads want fast, denormalized, query-optimized shapes, while writes want normalized, constraint-enforcing structures with transactional integrity. As a system scales, one shared model cannot serve both efficiently, and write-heavy and read-heavy workloads compete for the same resources.

### SECTION 02-SOLUTION

WRITE INFO: Split the responsibility into two sides. Commands mutate state through a dedicated write model; queries read through a dedicated read model. The read model is often an optimized, denormalized projection of the data, kept in sync by events. Each side can scale, schema, and be tuned independently.

### SECTION 03-STRUCTURE

WRITE INFO: - **Command side (write)** — operations that change state; validated, enforced, and executed transactionally.
- **Query side (read)** — operations that fetch state; optimized for reads (denormalized projections, read replicas, indexes).
- **Separate models** — distinct write and read representations of the same domain.
- **Synchronization mechanism** — typically events propagated from the write side to update the read side (eventual consistency).
- **Separate stores (optional)** — different databases or replicas for reads vs writes.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when a system has asymmetric read/write workloads that would benefit from independent scaling.
- Use when read and write concerns have conflicting data-shape requirements.
- Use in collaboration with Event Sourcing where the event log drives projections.
- Use when development teams benefit from separating write-focused and read-focused code.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
# COMMAND side: a method that changes state
class OrderCommandHandler:
    def place_order(self, cmd: PlaceOrder) -> None:
        order = self._order_store.append(cmd.items, cmd.customer)
        self._events.publish(OrderPlaced(order.id))   # drives the read side

# QUERY side: a method that only reads, via an optimized projection
class OrderQueryHandler:
    def get_dashboard(self, customer_id: int) -> list:
        # reads a denormalized projection purpose-built for this screen
        return self._read_db.fetch_dashboard(customer_id)
```
The write model stores full, normalized, validated state; the read model is a dedicated projection (built from events) optimized for how the UI actually queries it — the two sides can live in different stores and scale independently.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Independent scaling and optimization of reads and writes.
- Read models can be tailored exactly to query patterns and UI needs.
- Better separation of concerns and testability on each side.
- Natural fit with events and projections for rich read surfaces.

### Drawbacks
- Added complexity: two models, synchronization, and mapping between them.
- Eventual consistency requires clients to tolerate stale reads.
- More moving parts to operate and monitor.
- Overkill for systems with simple, symmetrical workloads.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - Event Sourcing (event stream is the natural feed for CQRS projections)
- Event-Driven Architecture (propagates changes from write side to read side)
- Repository (the write side's data access abstraction)

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
