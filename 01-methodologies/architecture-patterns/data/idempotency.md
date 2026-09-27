---
file: idempotency.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: IDEMPOTENCY
summary: Make repeated delivery of the same mutating request apply its effect only once, so that retries, double-clicks, and webhook re-deliveries are safe — no dupli...
category: Architecture
---

# Idempotency / Idempotent Request Handling

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Make repeated delivery of the same mutating request apply its effect only once, so that retries, double-clicks, and webhook re-deliveries are safe — no duplicate payments, creations, or emails.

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

WRITE INFO: Distributed systems cannot guarantee exactly-once delivery of messages or HTTP requests. A client that does not see a response may retry; a user may click a submit button twice; a webhook source may re-deliver the same event after an intermittent failure. If the service blindly re-executes each incoming mutating request, the same logical operation gets applied multiple times, producing duplicate records, double-charges, or repeated notifications. Some operations are naturally idempotent (a `PUT` of the same full state), but most creation-style mutations (`POST`, "charge", "send", "book") are not, and naive de-duplication on payload content is unreliable because genuinely distinct requests can share identical bodies.

### SECTION 02-SOLUTION

WRITE INFO: Make every mutating operation idempotent by key. The client (or an intermediate system such as a message broker) attaches a unique idempotency key to each logical operation — a value that is stable across all retries of that same operation but distinct from the key of any other operation. The server keeps a keyed store (typically in-memory or a durable key-value table) that records the idempotency key along with the outcome of the first execution of the request that carried it. On receiving a request, the server first checks the store:

- If the key is unknown, it executes the operation exactly once, atomically, and stores the resulting status/response under that key before returning it.
- If the key is already present, it returns the previously stored outcome without re-executing the operation.

The write of the outcome and the marking of the key must be atomic relative to concurrent duplicates, otherwise two simultaneous retries could both execute. The key store is given a TTL so that entries expire and storage does not grow without bound.

### SECTION 03-STRUCTURE

WRITE INFO: - **Client / producer** — generates a stable idempotency key per logical operation and repeats it on every retry.
- **Idempotency key** — a unique, stable identifier for one logical mutation (a UUID, a hash of the original request, or a message ID).
- **Idempotency store** — key-value storage mapping idempotency keys to their stored outcome (status code, response body, or completion result) plus a TTL.
- **Gate / interceptor** — checks the store before an operation runs, triggers execution on cache-miss, and records the result on completion.
- **Operation handler** — the business logic that actually performs the mutation once the gate grants a cache-miss.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use this when the same request may be delivered, retried, or fired more than once and a duplicate would corrupt state (payments, orders, account creation, emails).
- Use this when retry logic exists or is planned for network-time-sensitive operations.
- Use this when a consumer processes events or webhooks that guarantee at-least-once delivery.
- Use this when doing a synchronous call whose response may be lost between client and server.
- Do not force this on naturally idempotent requests (a full-state `PUT`) where it adds needless storage and latency.

### SECTION 05-EXAMPLE

WRITE INFO: A minimal in-memory idempotency gate using only the standard library. This illustrates the check-then-execute flow against a stored outcome keyed by an idempotency key.

```python
import threading, uuid

class IdempotencyGate:
    def __init__(self):
        self._results = {}
        self._lock = threading.Lock()

    def execute(self, key, operation):
        with self._lock:                       # atomic check + record
            if key in self._results:
                return self._results[key]      # already applied -> return stored
            if key in self._inflight:
                raise RuntimeError("in-flight retry for key")  # concurrent dup
            self._inflight.add(key)
        try:
            result = operation()               # run the mutation exactly once
        except Exception:
            with self._lock:
                self._inflight.discard(key)
            raise
        with self._lock:
            self._results[key] = result        # persist the outcome
            self._inflight.discard(key)
        return result

gate = IdempotencyGate()
key = str(uuid.uuid4())                        # same key reused across retries

for _ in range(3):                             # simulate retries / double-click
    print(gate.execute(key, lambda: ("charged", 200)))
# ('charged', 200) printed once; later calls return the stored result.
```

In production the lock and dict would be replaced with a durable, distributed key-value store (reserving the key, storing the response, and applying a TTL atomically), but the flow — check key, execute once on miss, return stored on hit — is identical.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Prevents duplicate side effects (charges, records, notifications) end to end.
- Makes retries and re-deliveries safe and automatic, removing the need for manual reconciliation.
- Improves resilience and reliability of at-least-once channels without requiring exactly-once messaging.
- Gives the caller a fast, predictable response for repeated keys.

### Drawbacks
- Adds a shared idempotency store that must be highly available, durable, and atomic under concurrency.
- Adds latency and storage cost per mutating operation, and keys must be expired with a TTL.
- Requires discipline: clients must generate and reuse a correct key per logical operation, or protection is bypassed.
- Race conditions between concurrent duplicate requests still require careful atomic reservation of the key.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Transaction Outbox** — persists the mutation together with the idempotency key so both are recorded in one atomic local transaction.
- **Event Sourcing** — every event is inherently a durable, unique record; replays can be made idempotent by key.
- **CQRS / Command** — idempotency sits on the command/ write path where duplicates would corrupt state.
- **Retry** — complements idempotency; retries become safe only when the underlying handler is idempotent or keyed.
- **Event-Driven** — consumers of at-least-once event streams rely on idempotent handlers.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
