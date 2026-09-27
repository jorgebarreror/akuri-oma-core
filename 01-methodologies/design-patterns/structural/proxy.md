---
file: proxy.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: PROXY
summary: Provide a surrogate or placeholder for another object to control access to it.
category: Structural
---

# Proxy

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Provide a surrogate or placeholder for another object to control access to it.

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

WRITE INFO: The real object may be expensive to create, live on a remote host, need privileged access, or require logging of every call. Clients should not pay those costs or handle those concerns, and direct access must often be gated.

### SECTION 02-SOLUTION

WRITE INFO: Introduce a Proxy that implements the same interface as the real subject and holds a reference to it. The proxy forwards calls but adds behavior before or after: lazy loading (creates only when needed), access control (checks permissions), logging, or caching.

### SECTION 03-STRUCTURE

WRITE INFO: - **Subject** — common interface shared by real subject and proxy.
- **RealSubject** — the actual, expensive or protected object.
- **Proxy** — implements Subject, controls access to and lifecycle of the RealSubject.
- **Client** — interacts only with the Proxy through the Subject interface.

### SECTION 04-APPLICABILITY

WRITE INFO: - **Lazy loading:** defer instantiation until the object is genuinely needed.
- **Access control:** restrict which callers may invoke operations.
- **Logging / auditing:** record every interaction transparently.
- **Remote proxy:** local stand-in for an object on another host.
- **Caching:** avoid repeated, expensive computations or fetches.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
class Server:
    def fetch(self, key: int) -> str:
        raise NotImplementedError

# Expensive remote/service object.
class RealServer(Server):
    def fetch(self, key: int) -> str:
        return f"value-{key}"

# Proxy: lazy creation + access control.
class Proxy(Server):
    def __init__(self, allowed: bool):
        self.allowed, self._real = allowed, None
    def fetch(self, key: int) -> str:
        if not self.allowed:
            return "DENIED"
        if self._real is None:          # lazy load only on first use
            self._real = RealServer()
        return self._real.fetch(key)

print(Proxy(False).fetch(1))  # DENIED (never touches RealServer)
print(Proxy(True).fetch(2))   # value-2
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Defers costly object creation until necessary (lazy loading).
- Centralizes access control, logging, and caching without touching the real object.
- Keeps the client interface unchanged and the real object decoupled from concerns.

### Drawbacks
- Adds an extra indirection layer and a bit of overhead per call.
- Can introduce a single point whose behavior is surprising if not transparent.
- A poorly written proxy may hold stale caches or leak permission logic.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Decorator** — same wrapper structure, but adds behavior instead of controlling access.
- **Adapter** — changes an interface; a proxy preserves it.
- **Flyweight** — manages shared object instances to save memory.
- **Facade** — a facade exposes one interface to a subsystem; a proxy controls one object.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
