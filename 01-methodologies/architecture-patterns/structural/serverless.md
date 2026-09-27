---
file: serverless.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: SERVERLESS
summary: Run application functions on demand in a fully managed runtime, scaling automatically and charging per invocation, without the team operating or provisioning...
category: Architecture
---

# Serverless / FaaS Architecture

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Run application functions on demand in a fully managed runtime, scaling automatically and charging per invocation, without the team operating or provisioning servers.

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

WRITE INFO: Traditional deployment requires the team to provision, configure, scale, patch, and pay for always-on servers, even when the actual workload is intermittent or bursty. This wastes capacity, adds operational burden, and couples cost to capacity rather than to actual usage.

### SECTION 02-SOLUTION

WRITE INFO: Application logic is written as discrete functions (Functions as a Service). The platform manages execution: it scales functions automatically from zero, invokes them on events or HTTP calls, and bills per run. The team is freed from infrastructure management and only pays for compute actually used.

### SECTION 03-STRUCTURE

WRITE INFO: - **Functions** — the unit of code (e.g., a Lambda handler) with a defined trigger.
- **Function runtime / FaaS platform** — the managed execution environment (AWS Lambda, Cloud Functions, Azure Functions).
- **Triggers / events** — HTTP requests, queues, object storage events, scheduled timers.
- **Statelessness and cold starts** — functions are ephemeral and disappoint in response; state lives in managed backing services.
- **BaaS/managed services** — databases, queues, storage, auth used alongside functions.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when workloads are intermittent, spiky, or event-driven with idle periods.
- Use when you want zero infrastructure management and per-invocation billing.
- Use for event-driven integrations (webhooks, stream processing, CRON-like jobs).
- Use when scalability "to zero" and automatic horizontal scaling are required.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
# A single FaaS function — platform-managed, event-triggered, stateless
import json

def handler(event, context):               # e.g., triggered by an HTTP POST /order
    body = json.loads(event["body"])
    order = {"id": body["id"], "user": body["user"]}
    # write to a managed database/queue (state is NOT kept in the function)
    persist_to_queue(order)
    return {"statusCode": 201, "body": json.dumps(order)}
```
The function is platform-managed: it scales from zero on demand, executes only when triggered, and the team never provisions, scales, or patches servers.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- No server management; the platform owns capacity and patching.
- Auto-scaling from zero to very high concurrency on demand.
- Pay-per-invocation aligns cost with actual usage.
- Fast to ship small, focused functions; teams stay infrastructure-light.

### Drawbacks
- Cold-start latency on first invocation.
- Statelessness restriction pushes state into external services.
- Vendor lock-in and "serverless sprawl" across many tiny functions.
- Harder to debug and observe distributed function invocations.
- Timeouts, cold-starts, and concurrency limits constrain design.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - Event-Driven Architecture (most triggers are events/queues/timers)
- API Gateway (routes HTTP requests to functions)
- Microservices (functions can form a highly granular service landscape)

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
