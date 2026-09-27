---
file: realtime-websocket.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: REALTIME_WEBSOCKET
summary: Push state changes to connected clients in real time without client polling
category: Architecture
---

# Realtime / WebSocket Gateway Push

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Push state changes to connected clients in real time without client polling. The core publishes a domain event; an infrastructure gateway subscribes to domain events and pushes typed payloads to connected sockets and rooms. The domain layer remains unaware of the transport.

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

WRITE INFO: Clients frequently need to react to state changes as they happen — a notification, a new message, a price change, a status update. A naive approach is polling: the client asks the server on a short interval, wasting connection attempts and server round-trips for every idle moment, and still delivering changes only at the next poll tick with added latency. Alternatively, the business/core layer might try to push directly, coupling it to a specific transport (WebSocket, SSE, FCM/APNs) and making its logic testable only in that context. The core needs to signal that something changed without knowing, or caring, who is connected or over which channel.

### SECTION 02-SOLUTION

WRITE INFO: Keep the domain layer decoupled from the transport by pushing through a transport-aware gateway. When the core executes a mutation it publishes a domain event describing the state change in a transport-agnostic, typed form. A realtime gateway subscribes to that event stream and is responsible for all connection and delivery concerns: managing sockets, grouping clients into rooms by subscription, authorizing who may receive which events, serializing the payload, and pushing it to the right recipients. Client-side listeners need no polling because the server initiates every message. Because the domain emits events and the gateway does all pushing, the core logic can be written, run, and unit-tested with no connection at all, and the gateway can be replaced (WebSocket ↔ SSE ↔ vendor push) without touching the domain.

### SECTION 03-STRUCTURE

WRITE INFO: - **Domain layer / core** — publishes realtime-relevant domain events as part of normal command handling; holds no transport knowledge.
- **Event stream / bus** — the channel over which the core publishes and the gateway subscribes (in-process, message queue, or pub/sub).
- **Realtime gateway** — transport-aware infrastructure (e.g. WebSocket/Socket.IO) that subscribes to events and performs the actual push.
- **Connection manager** — tracks live sockets and their lifecycle (connect, disconnect, heartbeat, reconnection).
- **Rooms / subscription registry** — maps recipients or subscriptions to connections so events are routed to the right audience.
- **Serializer / dispatcher** — converts a domain event into a typed wire payload and fans it out to the target sockets/rooms.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use this when clients need near-instant visibility of state changes without polling.
- Use this when the same state change must notify many clients (rooms, fan-out, presence, shared feeds).
- Use this when you want the domain logic to stay transport-agnostic and unit-testable.
- Use this when connection handling is complex enough to warrant a dedicated component (auth, reconnection, backpressure).
- Prefer it whenever polling latency or load becomes a problem; keep polling only for trivial, very low-frequency checks.

### SECTION 05-EXAMPLE

WRITE INFO: A minimal, transport-agnostic realtime fan-out using only the standard library. The core publishes a domain event; a gateway subscribes and pushes a payload to registered subscribers. The core never touches a socket.

```python
class EventBus:
    def __init__(self):
        self.subscribers = []
    def publish(self, event):
        for sub in list(self.subscribers):
            sub(event)                      # hypothetically: queue feed to gateway

class RealtimeGateway:
    """Subscribes to domain events; delivers to connected clients (WebSocket)."""
    def __init__(self, bus):
        self.clients = {}                   # room -> set of clients
        self.rooms = {}
        bus.subscribers.append(self.on_domain_event)

    def connect(self, client_id, room):
        self.clients.setdefault(client_id, set()).add(room)
        self.rooms.setdefault(room, set()).add(client_id)

    def on_domain_event(self, event):       # transport-aware dispatcher
        targets = self.rooms.get(event["room"], ())
        payload = {"type": event["type"], "data": event["data"]}
        for client_id in targets:
            print(f"push -> {client_id}: {payload}")   # in practice: ws.send(payload)

bus = EventBus()
gateway = RealtimeGateway(bus)
gateway.connect("alice", "room:1")
gateway.connect("bob", "room:1")

# Core logic: mutate state, then publish a typed domain event.
def place_bid(room, amount):
    bus.publish({"room": room, "type": "bid_updated", "data": {"amount": amount}})

place_bid("room:1", 250)
# push -> alice: {'type': 'bid_updated', 'data': {'amount': 250}}
# push -> bob:   {'type': 'bid_updated', 'data': {'amount': 250}}
```

The gateway can be swapped for any transport (raw WebSocket, Socket.IO, SSE, vendor push) without touching `place_bid` or the domain event contract; the core only publishes typed events.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Real-time delivery with minimal latency; no wasted polling traffic.
- Clean separation: the domain publishes events and stays ignorant of sockets and protocols.
- Scales fan-out cleanly by routing events to rooms/subscriptions rather than per-client glue in business logic.
- The transport is swappable (WebSocket, SSE, vendor push) behind the same event contract.

### Drawbacks
- Adds always-on connection infrastructure: connection lifecycle, auth on connect, reconnection, heartbeat.
- Requires managing workforce/backpressure when connected clients outpace the event throughput.
- Delivery is best-effort and out of band; durable/guaranteed delivery still needs a store (e.g. notifications inbox).
- Complexity of ordering, fan-out failure, and horizontal scaling of the gateway.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Event-Driven architecture** — the realtime gateway is a specialized subscriber to the core's event stream.
- **Observer / Publish-Subscribe** — the underlying decoupling between event producers and delivery consumers.
- **CQRS / Read Models** — realtime pushes often stream the latest read-model projections to clients.
- **Transaction Outbox** — reliably publishes the domain events that feed the gateway even under failure.
- **Webhooks** — a related push pattern for server-to-server notifications, whereas the gateway pushes to long-lived client connections.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
