# Serverless / FaaS Architecture

> **Category:** Architecture
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Run application functions on demand in a fully managed runtime, scaling automatically and charging per invocation, without the team operating or provisioning servers.

## Problem
Traditional deployment requires the team to provision, configure, scale, patch, and pay for always-on servers, even when the actual workload is intermittent or bursty. This wastes capacity, adds operational burden, and couples cost to capacity rather than to actual usage.

## Solution
Application logic is written as discrete functions (Functions as a Service). The platform manages execution: it scales functions automatically from zero, invokes them on events or HTTP calls, and bills per run. The team is freed from infrastructure management and only pays for compute actually used.

## Structure / Components
- **Functions** — the unit of code (e.g., a Lambda handler) with a defined trigger.
- **Function runtime / FaaS platform** — the managed execution environment (AWS Lambda, Cloud Functions, Azure Functions).
- **Triggers / events** — HTTP requests, queues, object storage events, scheduled timers.
- **Statelessness and cold starts** — functions are ephemeral and disappoint in response; state lives in managed backing services.
- **BaaS/managed services** — databases, queues, storage, auth used alongside functions.

## Applicability
- Use when workloads are intermittent, spiky, or event-driven with idle periods.
- Use when you want zero infrastructure management and per-invocation billing.
- Use for event-driven integrations (webhooks, stream processing, CRON-like jobs).
- Use when scalability "to zero" and automatic horizontal scaling are required.

## Consequences

### Benefits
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

## Example (code or description)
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

## Related Patterns
- Event-Driven Architecture (most triggers are events/queues/timers)
- API Gateway (routes HTTP requests to functions)
- Microservices (functions can form a highly granular service landscape)

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b