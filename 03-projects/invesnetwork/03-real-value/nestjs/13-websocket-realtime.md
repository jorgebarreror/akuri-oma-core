---
file: 13-websocket-realtime.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 13_WEBSOCKET_REALTIME
summary: A system that allows the server to **push updates to users in real-time** — without the user having to refresh the page. When a new message arrives, a task i
category: nestjs
scope: the nestjs specification
---

# WebSocket & Real-Time Communication

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A system that allows the server to **push updates to users in real-time** — without the user having to refresh the page. When a new message arrives, a task is assigned, or a notification comes in, the user sees it instantly.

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

WRITE INFO: ## What it is

A system that allows the server to **push updates to users in real-time** — without the user having to refresh the page. When a new message arrives, a task is assigned, or a notification comes in, the user sees it instantly.

## What it does

- **Chat Messaging**: Real-time 1-on-1 and group chat with instant message delivery
- **Notifications**: Push notifications for new alerts, invitations, and tasks
- **Task Updates**: Real-time task assignment and completion notifications
- **Calendar Counts**: Live counters for upcoming events
- **Invitation Alerts**: Instant notification when someone invites you

### WebSocket gateways

| Gateway | Namespace | Events |
|---------|-----------|--------|
| Chat Gateway | `/chat` | `notification:new`, `alert:new` |
| Summary Gateway | `/summary` | notifications, invitations, tasks, messages, calendar counts |
| Task Gateway | `/tasks` | `task:created`, `task:assigned`, `task:completed`, `task:updated` |

## How it's implemented

1. **Socket.IO** handles the WebSocket connections (with HTTP fallback)
2. **Zod-validated contracts** (`shared/realtime/contracts.ts`) define the shape of every message — both client and server messages are validated
3. **Firebase Auth handshake** verifies the user's identity when they connect
4. **Gateway adapters** (`ChatGatewayAdapter`, etc.) handle specific event types
5. **Domain events** (via EventEmitter2) trigger WebSocket broadcasts when something happens in the business layer

### How a real-time message works

1. User A sends a message to User B
2. Controller saves the message to the database
3. Controller emits a domain event: `CHAT_MESSAGE_CREATED`
4. Chat gateway listens for the event
5. Gateway validates the message against the zod contract
6. Gateway broadcasts to User B's connected socket
7. User B's frontend receives the message and displays it instantly

## Why it matters

- **User experience**: No page refreshes needed — updates appear instantly
- **Engagement**: Real-time features keep users active on the platform
- **Collaboration**: Multiple users can work together (e.g., same task board)
- **Responsiveness**: Critical updates (payments, approvals) reach users immediately
- **Reduced polling**: No need for clients to repeatedly ask "is there anything new?"

## Technical reasons

- Socket.IO provides automatic reconnection and HTTP fallback for unreliable networks
- Zod contracts prevent malformed messages from causing runtime errors
- Firebase Auth handshake ensures only authenticated users can connect
- Domain event → WebSocket bridge keeps business logic decoupled from real-time delivery
- Namespace separation prevents one gateway from being overwhelmed by all event types

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
