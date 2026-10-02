---
file: saga.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: SAGA
summary: Manage a long-lived, cross-module business transaction as a sequence of local transactions, each with an associated compensating action, so that when a step ...
category: Architecture
---

# Saga / Saga Orchestration

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Manage a long-lived, cross-module business transaction as a sequence of local transactions, each with an associated compensating action, so that when a step fails the already-completed steps are rolled back in reverse order. This provides end-to-end consistency across services without a distributed transaction.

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

WRITE INFO: A single business operation often spans multiple services or modules, each with its own database. Classic distributed transactions (two-phase commit) are slow, fragile, and often unsupported across heterogeneous systems. Failing midway leaves the system partially updated — funds reserved in one service but never dispatched in another — with no straightforward way to unwind.

### SECTION 02-SOLUTION

WRITE INFO: Model the business transaction as a **saga**: an ordered sequence of local transactions. Each step commits its own change immediately, and each step declares a **compensation** — an action that undoes it. On success the saga runs forward to completion. On failure, the saga runs the compensations of all completed steps in reverse order to restore a consistent state. Because each step is an ordinary local transaction, no distributed locking or two-phase commit is required.

A saga is coordinated in one of two ways:
- **Orchestration:** a central coordinator (the *orchestrator*, analogous to a choreographer) tells each participant what to do, tracks responses, and decides the next step or triggers compensation.
- **Choreography:** there is no central controller; each service performs a local step and publishes an event, and the next step is triggered by reacting to that event.

### SECTION 03-STRUCTURE

WRITE INFO: - **Saga (transaction):** the ordered set of local steps that collectively implement the business operation.
- **Local transaction (step):** an individual, independently committed unit of work within one service/module.
- **Compensation (undo action):** a reverse operation for each step, invoked when the saga must roll back.
- **Orchestrator (orchestration variant):** central piece that drives steps and compensations.
- **Event bus / message broker (choreography variant):** the channel over which steps signal completion and trigger the next step.
- **Saga Log / State Store:** durable record of saga progress used for recovery and visibility.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when a business transaction spans multiple services/modules, each owning its own database.
- Use when strong, distributed atomicity (two-phase commit) is unavailable or unacceptable.
- Use when you need guaranteed-consistent rollback without long-held locks.
- Use for long-running, multi-step business processes (booking, ordering, account transfer).
- Use when each participant can be asked to undo or compensate its own work.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
"""Orchestrated saga sketch using only the standard library."""

class SagaQuestion(object):
    def __init__(self, question, answer):
        self.question = question
        self.answer = answer

class SagaMissingAnswerError(Exception):
    pass

class Orchestrator:
    """Drives forward steps and, on failure, runs compensations in reverse."""
    def __init__(self, steps):
        self._steps = steps  # list of (action, compensate, description)
        self._history = []

    def run(self):
        try:
            for action, _, description in self._steps:
                print("STEP", description)
                action()
                self._history.append(description)
            print("SAGA COMMITTED:", ", ".join(self._history))
        except Exception as exc:
            print("FAILURE ->", exc)
            # Roll back completed steps in reverse order.
            for _, compensate, description in reversed(self._steps):
                if description in self._history:
                    print("COMPENSATE", description)
                    compensate()

def reserve(p): print("  reserved seat");    p.reserved = True
def charge(p):  print("  charged card");     p.charged = True
def notify(p):  raise RuntimeError("gateway down")

def release_seat(p):  p.reserved = False; print("  seat released")
def refund(p):        p.charged = False;  print("  card refunded")

# Usage: wire ordered steps with their compensating actions and run.
payload = type("P", (), {"reserved": False, "charged": False})
orchestrator = Orchestrator([
    (lambda: reserve(payload), lambda: release_seat(payload), "reserve seat"),
    (lambda: charge(payload),  lambda: refund(payload),      "charge card"),
    (lambda: notify(payload), lambda: None,                  "send confirmation"),
])
orchestrator.run()
```
This sketch shows the orchestrator pattern's essence: steps execute in order, each with a paired compensation, and a mid-run failure triggers the completed compensations in reverse so the system returns to a consistent state.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- No distributed transaction — each step commits locally and independently.
- Long-lived operations are supported without holding cross-system locks.
- Scales and stays decoupled: participants are assembled by orchestration or events.
- Rollback is explicit and composable through compensation steps.
- Resumable: a saga log allows retry and recovery of in-flight transactions.

### Drawbacks
- Eventual consistency: state is only consistent after the whole saga finishes; intermediate states are visible.
- No isolation at the transaction level — the saga needs its own concurrency controls.
- Designing correct compensations is hard, and some operations cannot be cleanly undone.
- Orchestrator becomes a single point of complexity/failure to monitor and operate.
- Handling partial failures, retries, and idempotency requires careful engineering.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Choreography:** the decentralized alternative — services react to events instead of a central coordinator directing them.
- **Transactional Outbox:** reliable event publication that a choreographed saga often relies on for correct step triggering.
- **CQRS / Event Sourcing:** sagas commonly command state changes and track them through events/logs.
- **Command & Query Responsibility Separation:** saga commands issue through service APIs; queries observe saga state.
- **Dead Letter / Retry:** mechanisms that cooperate with a saga log for durable recovery.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
