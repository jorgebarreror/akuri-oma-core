# Hexagonal Architecture (Ports & Adapters)

## What it is

An architectural pattern where **business logic is completely separated from infrastructure**. The business core defines "ports" (interfaces) for what it needs, and "adapters" (implementations) connect those ports to real systems like databases, APIs, or file storage. The business code never knows which database or API it's talking to.

## What it does

- **Decoupling**: Business logic doesn't import database code, HTTP frameworks, or external APIs
- **Testability**: Business logic can be tested with mock adapters (no real DB needed)
- **Replaceability**: Swap Firebase for Postgres by writing a new adapter — business code unchanged
- **Multi-Module Communication**: Modules talk through ports, never through each other's internals

### The two types of ports

| Port Type | Purpose | Example |
|-----------|---------|---------|
| **Inbound** (driving) | How the outside world calls the business | HTTP controllers, WebSocket gateways |
| **Outbound** (driven) | How the business calls the outside world | Database repositories, email senders, file storage |

### Real example

```
Property module needs to store data
    ↓
Defines: PropertyRepositoryPort (interface)
    ↓
Provides: DcPropertyRepository (adapter using DataConnect)
    ↓
Business code uses: PropertyRepositoryPort (never knows about DataConnect)
```

## How it's implemented

1. **Port interfaces** live in `shared/contracts/ports/` (51 port interfaces)
2. **Adapters** implement those interfaces in each module's `infrastructure/adapters/` folder
3. **DI tokens** (e.g., `PROPERTY_REPOSITORY`) connect ports to adapters at runtime
4. **Module wiring** (`providers: [{ provide: PROPERTY_REPOSITORY, useClass: DcPropertyRepository }])` binds the implementation
5. **Cross-module communication** uses only ports — Module A imports Module B's exported token, never its internals

### The two legal wiring modes

**Mode A — Consumer-owned port**: The consuming module defines the port it needs, and the provider module exports its repository token. The consumer's adapter translates between the two.

**Mode B — Global-shared contract**: Platform-wide contracts live in `@/shared/contracts/`. The provider implements the adapter and registers it `@Global` in the composition root (`app.module.ts`).

## Why it matters

- **Flexibility**: Change infrastructure without touching business logic
- **Testability**: Mock adapters make unit tests fast and reliable
- **Team independence**: Different teams can work on different adapters without conflicts
- **Technology freedom**: No lock-in to any specific database, API, or framework
- **Clean code**: Business logic is readable without infrastructure noise

## Technical reasons

- NestJS dependency injection naturally supports the port/adapter pattern
- DI tokens prevent compile-time coupling between modules
- The `@Global` decorator makes platform-wide adapters available everywhere without repeated imports
- Port interfaces are pure TypeScript — no framework dependencies
- The composition root (`app.module.ts`) is the only place that knows both sides of a contract
