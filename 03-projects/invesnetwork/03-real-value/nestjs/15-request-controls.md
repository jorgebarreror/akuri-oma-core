# Request Controls (Rate Limiting & Request ID)

## What it is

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
