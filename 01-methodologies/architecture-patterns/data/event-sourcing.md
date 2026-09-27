---
file: event-sourcing.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: EVENT_SOURCING
summary: Persist the state of an application as an immutable sequence of events that describe the changes, rather than storing only the current state; the current sta...
category: Architecture
---

# Event Sourcing

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Persist the state of an application as an immutable sequence of events that describe the changes, rather than storing only the current state; the current state is obtained by replaying those events.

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

WRITE INFO: Storing only the current state loses history, makes auditing hard, and provides no way to reproduce how a value came to be — past states, root-cause analysis, and time-based reasoning are unavailable. It also couples the storage directly to the latest shape of the data model.

### SECTION 02-SOLUTION

WRITE INFO: Every state change is recorded as an event in an append-only event store. The current state of any aggregate is derived by replaying its events in order. Since events are immutable and never edited or deleted (except corrections appended as new events), a complete, auditable history is preserved and any past state can be reconstructed.

### SECTION 03-STRUCTURE

WRITE INFO: - **Event** — an immutable record of something that happened (e.g., `OrderPlaced`, `AmountWithdrawn`).
- **Event store** — the append-only persistence of the event sequence.
- **Aggregate** — a boundary that enforces invariants by loading its events and deciding on new ones.
- **Projection / read model** — state built from the event stream for efficient queries.
- **Event sourcing handler** — applies events to reconstruct or update state.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when you need a complete audit trail and full history of changes.
- Use when you need to reconstruct state at any point in time or reason about a temporal model.
- Use when domain logic naturally emits events (banking, orders, workflows).
- Use when projecting different read views from the same source of truth.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
from dataclasses import dataclass
from datetime import datetime

@dataclass(frozen=True)
class AccountOpened:
    owner: str
    at: datetime

@dataclass(frozen=True)
class MoneyDeposited:
    amount: int
    at: datetime

@dataclass(frozen=True)
class MoneyWithdrawn:
    amount: int
    at: datetime

class Account:
    def __init__(self, events: list):
        self.balance = 0
        for e in events:                      # replay to reach current state
            self.apply(e)

    def apply(self, e):
        if isinstance(e, AccountOpened):
            self.balance = 0
        elif isinstance(e, MoneyDeposited):
            self.balance += e.amount
        elif isinstance(e, MoneyWithdrawn):
            self.balance -= e.amount

events = [AccountOpened("alice", datetime.now()),
          MoneyDeposited(100, datetime.now()),
          MoneyWithdrawn(30, datetime.now())]

acct = Account(events)
print(acct.balance)                       # => 70, derived purely by replay
```
State is never stored directly; the sequence of events stored in the append-only log defines it.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Full auditability and replayable history.
- Ability to rebuild current state, derive past states, and re-project new read models.
- The event log is a rich, non-destructive record — no lossy overwrites.
- Events integrate naturally with CQRS and event-driven consumers.

### Drawbacks
- Eventual consistency between the log and projected state.
- Event schema evolution is mandatory and versioning is non-trivial.
- Snapshots are often needed to avoid ever-growing replay cost.
- Different mental model from naive CRUD; more complex tooling.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - CQRS (read models are typically projections of the event stream)
- Event-Driven Architecture (the event log feeds asynchronous consumers)
- Repository (the write side's access to the event-backed aggregate)

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
