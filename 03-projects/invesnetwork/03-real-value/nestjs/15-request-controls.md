---
file: 15-request-controls.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 15_REQUEST_CONTROLS
summary: Infrastructure that **protects the system from abuse** and **makes debugging possible**. Rate limiting prevents any single IP from flooding the server, and e
category: nestjs
scope: the nestjs specification
---

# Request Controls (Rate Limiting & Request ID)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Infrastructure that **protects the system from abuse** and **makes debugging possible**. Rate limiting prevents any single IP from flooding the server, and every request gets a unique ID so you can trace it through the system if something goes wrong.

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

Infrastructure that **protects the system from abuse** and **makes debugging possible**. Rate limiting prevents any single IP from flooding the server, and every request gets a unique ID so you can trace it through the system if something goes wrong.

## What it does

- **Global Rate Limiting**: Maximum 100 requests per minute per IP (production), 500 per minute (development)
- **Request ID**: Every request gets a unique identifier (`X-Request-Id` header)
- **Request ID Propagation**: The ID flows through all logs and error responses
- **System Readiness Check**: Blocks requests until the system is fully initialized
- **Audit Interceptor**: Logs every mutating request (POST, PUT, PATCH, DELETE) with timing

## How it's implemented

1. **ThrottlerGuard** (from `@nestjs/throttler`) runs on every request and counts requests per IP
2. **RequestIdMiddleware** generates a UUID for each request and attaches it to the request object
3. **GlobalAuditInterceptor** logs the request method, path, user, timing, and status
4. **SystemReadinessGuard** checks if the system has finished bootstrapping before allowing requests
5. **RequestIdMiddleware** is registered globally in `app.module.ts`

### How rate limiting works

1. User's IP makes request #1 → counter: 1/100
2. User's IP makes request #50 → counter: 50/100
3. User's IP makes request #101 → rejected with `429 Too Many Requests`
4. Window resets after 60 seconds → counter goes back to 0

## Why it matters

- **Abuse prevention**: Stops DDoS and brute-force attacks at the edge
- **Debugging**: Request IDs let you trace a specific request through all logs
- **Stability**: Rate limiting ensures the server stays responsive under load
- **Compliance**: Audit logs satisfy security and compliance requirements
- **Operational visibility**: knowing which requests are slow or failing

## Technical reasons

- IP-based rate limiting is the first line of defense (no auth required)
- Request IDs are generated at the middleware level, before any controller runs
- The audit interceptor runs after the response is sent, so it captures timing accurately
- System readiness guard prevents partially-initialized systems from serving bad data
- The throttler is configurable per environment (stricter in production)

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
