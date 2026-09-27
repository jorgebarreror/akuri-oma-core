---
file: 04-websocket-realtime.md
doc-type: HOW_TO
level: L2
area: A2
position: 4
title: STRESS_TEST_WEBSOCKET_REALTIME
summary: Declares how to stress the Socket.IO realtime gateways (summary, chat,
  task) simulating many concurrent authenticated connections — handshake token,
  namespaces, events, the socket:error envelope, the 3-push-gateway contract, and
  why plain k6 is insufficient for the Socket.IO protocol.
---

# STRESS_TEST_WEBSOCKET_REALTIME


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: purpose = "To declare how to open N concurrent authenticated Socket.IO connections
and measure the behavior of the backend realtime gateways."


### SECTION 02-USE-MODES

WRITE INFO: - USE_MODE=INFORM: understand the handshake and the events.
- USE_MODE=CONSTRUCT: implement the connection generator.
- USE_MODE=AUDIT: verify the scenario uses a token and measures connections/events.
- USE_MODE=FIX: correct the generator (namespace, token or event).

## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: - TECH=SOCKET.IO (transport over WebSocket; NOT raw WebSocket).
- TECH=ARTILLERY (engine `socketio`) — recommended for the Socket.IO protocol.
- TECH=NODE (`socket.io-client`) — alternative for a custom generator.
- TECH=K6 — supports raw WebSocket (`k6/experimental/websockets`), does NOT speak the
  Socket.IO protocol; use only if testing the raw WS endpoint.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: - ARCH_PATTERN=THREE_PUSH_GATEWAYS (summary, chat, task) — see `src/shared/realtime/contracts.ts`.
- ARCH_PATTERN=HANDSHAKE_AUTH (token in `client.handshake.auth.token`).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: - DESIGN_PATTERN=WIRE_CONTRACT (every emission is zod-validated; malformed → `socket:error`).
- DESIGN_PATTERN=ROOM_PER_USER (chat joins the client to the room = `user.id`).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: - VISUAL_PATTERN=EVENT_TABLE.
- VISUAL_PATTERN=NUMBERED_SECTIONS.

## CHAPTER 3: STEPS


### SECTION 01-AUTHENTICATE-HANDSHAKE

READ `03-authentication.md`; obtain `idToken`.
WRITE INFO: EXECUTE connect with options `{ auth: { token: idToken } }`.
CONFIRM the gateway does NOT call `client.disconnect(true)` (that is the reject path).
IF rejected THEN the token is missing/expired → re-mint.

### SECTION 02-TARGET-GATEWAYS

READ the gateway table:
WRITE INFO: | gateway | namespace | auth | events out |
|---|---|---|---|
| CommunicationChatGateway | `/` (default) | `handshake.auth.token` | `notification:new`, `alert:new`, `socket:error` |
| UtilityTransversalSummaryGateway | `/summary` | `handshake.auth.token` | `summary:updated` |
| TaskRealtimeGateway | `/tasks` | `handshake.auth.token` | task events (`contracts.ts`) |

### SECTION 03-RAMP-CONNECTIONS

WRITE INFO: EXECUTE a staged connect ramp (e.g. 50 → 200 → 500 concurrent sockets).
LOOP over each stage DO
WRITE INFO:   record connected count, disconnect count, and error/reject count
END
WRITE INFO: CONFIRM unexpected rejects (bad token) are counted separately from normal disconnects.

### SECTION 04-MEASURE

WRITE INFO: metrics = {connected, rejected, disconnected, connect_p95_ms, events_received}.
IF testing push delivery THEN trigger a domain event and measure receive latency.

### SECTION 05-KNOWN-COST

WRITE INFO: RECORD that each connection triggers `admin.auth().verifyIdToken` + user resolution,
so N sockets = N auth round-trips at connect time. Measure connect-time cost separately
from steady-state (idle sockets, then event delivery).

## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

INVOKE `python3 deterministic/check.py --path .`
IF result != PASS THEN VERDICT=FAIL ELSE VERDICT=PASS.

### SECTION 02-REPORT

WRITE INFO: report with format:
WRITE INFO: TE document = 04-websocket-realtime.md
WRITE INFO: TE verdict = <VERDICT>
WRITE INFO: TE result = <PASS | FAIL>
WRITE INFO: TE details = <max concurrent sockets; reject rate; connect p95>
