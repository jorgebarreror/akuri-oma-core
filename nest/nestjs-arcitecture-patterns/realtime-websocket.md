---
file: realtime-websocket.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: REALTIME_WEBSOCKET
summary: The frontend must learn about domain changes (task assigned, chat message, notification)
category: nestjs-arcitecture-patterns
---

# Realtime WebSocket Gateway — Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The frontend must learn about domain changes (task assigned, chat message, notification)

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L4 · Arena A3. Governs `infrastructure/realtime/*.gateway.ts` and the `@OnEvent`
> bridge from domain events to Socket.IO push.

## Problem

The frontend must learn about domain changes (task assigned, chat message, notification)
**without polling**. Polling adds latency, load and complexity; the domain layer must not know
about WebSocket at all.

## When to use it

- Any module whose domain events must reach connected clients in real time.
- Current usage: `main/substrate/task` (`infrastructure/realtime/task.realtime-gateway.ts`),
  `main/communications/chat` (`infrastructure/adapters/communication.chat-gateway.adapter.ts`).
  SSE streams (e.g. `analytics/ai` `ai.chat-stream.use-case.ts`) are a related, request-based
  variant documented within the module, not demoted here.

## Solution / implementation in this stack

- The **domain publishes a domain event** (via `EventEmitter2` and/or the outbox) — no
  framework knowledge in `domain/`.
- An **infrastructure gateway** (`@WebSocketGateway`, Socket.IO) listens with `@OnEvent` and
  pushes to connected sockets:

```
domain use-case ──emit──> (EventEmitter2 / outbox)
                              │
                              ▼
@OnEvent ──> task.realtime-gateway.ts ──> socket.to(room).emit(event, payload)
```

Key A3 artifacts:
- `main/substrate/task/infrastructure/realtime/task.realtime-gateway.ts` — pushes
  `TaskCreatedEvent`, `TaskAssignedEvent`, `TaskCompletedEvent`, `TaskStatusChangedEvent`, etc.
- `main/communications/chat/infrastructure/adapters/communication.chat-gateway.adapter.ts` —
  chat gateway that composes auth (`IamAuthPort`), notification entities and
  `RealtimeEmitterPort` for push.
- Socket.IO payload contract typed per event (e.g. `TaskWsPayload { event, task {...} }`).
- CORS hardened: same-origin/localhost frontends + env-declared `FRONTEND_APP_URL`.

Notable consequence: realtime modules legitimately import the notification module's
`CommunicationNotification` entity and shared ports to build the push payload. The gate's
cross-module coupling rule does not yet recognize the `infrastructure/realtime/` pattern, so
these imports surface as coupling warnings — they must be declared as approved exceptions in
the module's `05-warnings.md` until the gate learns the pattern.

## Out of scope / limits

- The gateway is a **push transport**, not a domain model: it holds no business state.
- SSE request streams (chat-stream style) are a different transport and live in the module's
  own docs.
- Event delivery durability is the outbox's job (P2); the gateway is best-effort push.

## Deterministic gate and status

No dedicated `check-*.ts` yet. The structure is verified by `04-audit-infrastructure`
(`check-cross-module-imports.ts`, `check-adapters.ts`) and `check-zero-entities-infra.ts`
(the gateway must contain no entities). **Status: Active — chat, task.**

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
