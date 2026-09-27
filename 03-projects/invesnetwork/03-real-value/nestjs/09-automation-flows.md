---
file: 09-automation-flows.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 09_AUTOMATION_FLOWS
summary: A system that lets you **automate business processes** by defining triggers, conditions, and actions. When something happens (a new listing is created, a cro
category: nestjs
scope: the nestjs specification
---

# Automation & Flows Engine

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A system that lets you **automate business processes** by defining triggers, conditions, and actions. When something happens (a new listing is created, a cron schedule fires, someone calls a webhook), the system automatically executes a chain of operations — like a digital assembly line.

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

A system that lets you **automate business processes** by defining triggers, conditions, and actions. When something happens (a new listing is created, a cron schedule fires, someone calls a webhook), the system automatically executes a chain of operations — like a digital assembly line.

## What it does

- **Triggers**: Start automation from multiple sources:
  - **Manual**: Button click in the UI
  - **Webhook**: External system calls a REST endpoint
  - **Scheduled (Cron)**: Time-based triggers (e.g., "every day at 9am")
  - **Event**: React to domain events (e.g., "when a property is created")

- **Branching**: Automations can have success/failure paths:
  - On success → continue to next step
  - On failure → take an alternative path or log the error

- **Run Audit**: Every automation execution is logged with:
  - What triggered it
  - Each step's input and output
  - Success/failure status
  - Timing information
  - Secrets are automatically redacted from logs

- **Distributed Locks**: Scheduled automations use locks to prevent duplicate execution across multiple server instances

## How it's implemented

1. **AutomationAction** entity defines the automation: trigger type, steps, success/failure paths, webhook secret
2. **AutomationExecutorService** walks the automation tree, executing each step and following branches
3. **AutomationWebhookController** handles incoming webhook calls with SHA-256 token verification (timing-safe comparison)
4. **AutomationRunLogService** writes execution logs to Firestore with automatic secret redaction
5. **@SynchronizedCron decorator** ensures scheduled automations run only once across multiple instances
6. Domain events (`AUTOMATION_RUN_STARTED`, `AUTOMATION_STEP_COMPLETED`, `AUTOMATION_RUN_COMPLETED`) notify other parts of the system

### How a webhook automation works

1. External system sends `POST /automation/webhook/:id/trigger` with a secret token
2. System verifies the token using SHA-256 hash comparison
3. System checks idempotency (same request won't trigger twice)
4. Executor walks the automation tree, running each operation
5. On success: follows the `onSuccess` branch
6. On failure: follows the `onFailure` branch
7. Full run log is written to Firestore

## Why it matters

- **Efficiency**: Repetitive tasks run automatically, saving human time
- **Consistency**: Automated processes follow the exact same steps every time
- **Integration**: Webhooks allow external systems to trigger workflows
- **Auditability**: Every automation run is logged, satisfying compliance requirements
- **Reliability**: Distributed locks prevent duplicate executions in production

## Technical reasons

- Tree-walking executor supports complex branching without nested callbacks
- SHA-256 token hashing with timing-safe comparison prevents timing attacks
- Firestore run-logs don't impact transactional database performance
- Domain events allow loose coupling between automation and other modules
- Idempotency keys prevent duplicate webhook triggers

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
