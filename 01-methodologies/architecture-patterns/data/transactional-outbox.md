---
file: transactional-outbox.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: TRANSACTIONAL_OUTBOX
summary: Atomically publish events alongside business data changes by writing the event to an outbox table in the same database transaction, and then have a separate ...
category: Architecture
---

# Transactional Outbox

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Atomically publish events alongside business data changes by writing the event to an outbox table in the same database transaction, and then have a separate relay/dispatcher read pending rows and publish them to a broker. This makes the business state change and its corresponding event consistent, even though the database and the message broker cannot commit atomically together.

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

WRITE INFO: When an application must both change its own data and notify other systems, two separate writes are involved: a database commit and a message publish to an external broker. These cannot be performed atomically across two systems — this is the *dual-write problem*. If the message is published first and the transaction rolls back, other systems act on an event that never happened; if the transaction commits first and the publish fails, the event is lost and downstream systems never learn about the change.

### SECTION 02-SOLUTION

WRITE INFO: Execute the business update and an event record within a single local database transaction:
- Alongside the regular row change, insert a row describing the event (topic, payload, status, id) into an **outbox table**.
- When the transaction commits, the event is durably stored with the data — transactionally consistent.
- A separate **relay / dispatcher** (a poller or a transaction log tailer) reads pending outbox rows, publishes them to the broker, and marks them as processed (or deletes them) only after a successful publish.
- Consumers handle at-least-once delivery: duplicate publishes are possible, so consumers must be **idempotent** (processing an event twice has the same effect as once).

### SECTION 03-STRUCTURE

WRITE INFO: - **Business table(s):** the application data being modified.
- **Outbox table:** stores staged event records with an identity, topic, payload, and status/processed flag.
- **Application transaction:** wraps both the business change and the outbox insert in a single atomic unit.
- **Relay / dispatcher:** a background process or transaction-log listener that scans for unprocessed outbox rows and forwards them to the broker.
- **Message broker:** the external event destination.
- **Idempotent consumer(s):** downstream handlers designed to tolerate duplicates.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when you must atomically persist a state change and emit an event to an external system.
- Use when you cannot rely on infrastructure that guarantees distributed transactions between DB and broker.
- Use when you need at-least-once, reliable event delivery with no event loss.
- Use when compliance or audit requires a durable record of every event that was emitted.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
"""Transactional outbox sketch using only the standard library (in-memory)."""

class InMemoryDb:
    def __init__(self):
        self.accounts = {"A-1": 100}
        self.outbox = []
        self._savepoint = None

    def transaction(self):
        self._savepoint = (dict(self.accounts), list(self.outbox))
        return self

    def commit(self):
        self._savepoint = None

    def rollback(self):
        self.accounts, self.outbox = self._savepoint  # restore from savepoint
        self._savepoint = None

class AccountService:
    def __init__(self, db: InMemoryDb):
        self.db = db

    def debit(self, account: str, amount: int) -> None:
        with self.db.transaction() as tx:
            if self.db.accounts[account] < amount:
                self.db.rollback()
                raise ValueError("insufficient funds")
            self.db.accounts[account] -= amount
            # Event staged in the SAME transaction as the data change.
            self.db.outbox.append({"event": "account_debited",
                                   "account": account, "amount": amount})
            self.db.commit()

class Relay:
    """Reads pending outbox rows and 'publishes' them to the broker."""
    def __init__(self, db: InMemoryDb):
        self.db = db

    def dispatch(self) -> None:
        for row in self.db.outbox:
            # Simulated broker publish (at-least-once; consumers must be idempotent).
            print("PUBLISHED", row)
        self.db.outbox.clear()

# Usage: the debit and its event commit together, then the relay delivers.
db = InMemoryDb()
service = AccountService(db)
service.debit("A-1", 30)   # data and outbox row committed atomically
Relay(db).dispatch()
```
This sketch highlights the essential mechanism: the account update and the staged event commit inside one transaction, and a separate relay delivering the outbox rows afterward — with the obvious caveat that a real implementation uses a relational database, a durable relay (poller or log tailer), and idempotent consumers.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Eliminates the dual-write problem: data change and event are committed together.
- Guarantees at-least-once delivery — no event is lost after the transaction commits.
- Decouples downstream systems: the relay can be retried without blocking business writes.
- Events can be replayed from the outbox table for recovery or audit.
- Works with ordinary relational transactional semantics; no special broker features required.

### Drawbacks
- Adds complexity: a new schema, a relay process, and lifecycle tracking for outbox rows.
- Delivery is at-least-once, so consumers must be idempotent to guard against duplicates.
- The relay introduces a latency/ordering concern and must be monitored and scaled.
- Outbox table must be pruned or archived to avoid unbounded growth.
- Ordering is only as reliable as the ordering guarantees of the relay and broker.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Event-Driven Architecture:** the consumption side — events published from the outbox drive downstream behavior.
- **Inbox Pattern:** the complementary consumer-side pattern for handling received events exactly once.
- **CQRS / Event Sourcing:** the outbox may feed projection or event-log stores.
- **Saga:** reliable event publication is often a prerequisite for reliable saga coordination.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
