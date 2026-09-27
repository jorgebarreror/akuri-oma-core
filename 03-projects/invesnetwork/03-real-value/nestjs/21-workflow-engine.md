# Workflow Engine (State Machine Validator)

## What it is

A **declarative system for defining and enforcing state transitions**. Instead of writing `if/else` chains to check if a state change is allowed, you declare the allowed transitions in a configuration, and the engine validates every transition automatically.

## What it does

- **Declarative Transitions**: Define allowed state changes in a configuration object
- **Runtime Validation**: The engine rejects illegal transitions with clear error messages
- **Stateless**: No database, no storage — pure in-memory validation
- **Cross-Module**: Any module can use the engine via the shared `WORKFLOW_ENGINE` token

### Example configuration

```typescript
const propertyWorkflow: WorkflowConfig = {
  DRAFT:      { canGoTo: ['ACTIVE', 'CANCELLED'] },
  ACTIVE:     { canGoTo: ['SOLD', 'ARCHIVED', 'PENDING'] },
  PENDING:    { canGoTo: ['ACTIVE', 'SOLD', 'CANCELLED'] },
  SOLD:       { canGoTo: [] },           // terminal state
  CANCELLED:  { canGoTo: ['DRAFT'] },     // can reopen
  ARCHIVED:   { canGoTo: ['ACTIVE'] },    // can unarchive
};
```

## How it's implemented

1. **WorkflowConfig interface** defines the shape: `{ [state]: { canGoTo: string[] } }`
2. **WorkflowEngineService** provides two methods:
   - `validateTransition(from, to, config)` → returns `boolean`
   - `transition(from, to, config)` → returns the new state or throws
3. **WORKFLOW_ENGINE token** is `@Global()` — any module injects it without importing the engine module
4. The engine is **pure**: no persistence, no HTTP, no business logic — just transition validation

### How a transition works

1. Property is in state `DRAFT`
2. User requests transition to `ACTIVE`
3. Controller calls `workflowEngine.validateTransition('DRAFT', 'ACTIVE', propertyWorkflow)`
4. Engine checks: is `ACTIVE` in `DRAFT.canGoTo`? → Yes → transition allowed
5. Controller proceeds with the business logic
6. If user requested `DRAFT → SOLD`, engine would reject it (not in allowed transitions)

## Why it matters

- **Single source of truth**: Transition rules are declared once, not scattered across controllers
- **Prevents bugs**: Impossible to accidentally allow illegal state changes
- **Testability**: Transition rules can be tested without any infrastructure
- **Consistency**: Every module uses the same validation mechanism
- **Readability**: The workflow configuration is self-documenting

## Technical reasons

- Stateless design means the engine is inherently thread-safe and testable
- The `@Global` module means zero configuration to use from any module
- Pure validation (no side effects) makes the engine predictable
- The config-based approach separates "what transitions are allowed" from "what happens during a transition"
- Composable with the dual-state pattern: each entity can have its own workflow config
