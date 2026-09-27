---
file: adapter.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: ADAPTER
summary: Convert the interface of a class into another interface that clients expect, so that incompatible interfaces can work together.
category: Structural
---

# Adapter

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Convert the interface of a class into another interface that clients expect, so that incompatible interfaces can work together.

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

WRITE INFO: Two components have incompatible interfaces: existing code expects one method signature while a new class exposes a different one. Rewriting either side is costly, risky, or not possible. Without a bridge, the two pieces cannot interoperate.

### SECTION 02-SOLUTION

WRITE INFO: Introduce an Adapter object that wraps the incompatible class ("adaptee") and exposes the target interface expected by the client. The client talks only to the Adapter, which translates client calls into the adaptee's actual method calls. This lets old code integrate with a new system without modifying either side.

### SECTION 03-STRUCTURE

WRITE INFO: - **Target** — the interface that clients expect.
- **Client** — collaborates with Target objects.
- **Adapter** — implements Target and wraps an Adaptee, translating calls.
- **Adaptee** — the existing, incompatible class whose interface is adapted.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use this when you want to reuse an existing class whose interface does not match what you need.
- Use this when integrating legacy or third-party code into a new system.
- Use this to unify a group of otherwise similar classes behind one common interface.
- Use this when you want a class that cannot be subclassed or modified to conform to a target interface.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
# Target interface a client expects.
class Target:
    def request(self) -> str:
        raise NotImplementedError

# Existing, incompatible class (legacy / third-party).
class LegacyService:
    def special_request(self) -> str:
        return "Legacy response"

# Adapter makes LegacyService fit the Target interface.
class Adapter(Target):
    def __init__(self, adaptee: LegacyService):
        self.adaptee = adaptee

    def request(self) -> str:
        # Translate the new interface call into the old one.
        return f"Adapted: {self.adaptee.special_request()}"

# Client works only through the Target interface.
def client(target: Target) -> None:
    print(target.request())

client(Adapter(LegacyService()))  # Adapted: Legacy response
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Lets incompatible classes integrate without changing either of them.
- Increases reusability of existing classes (legacy and third-party code).
- Adds an indirection layer that decouples client code from concrete implementations.

### Drawbacks
- Adds an extra layer of indirection, which can introduce slight overhead.
- Can dilute the adaptee's own specialized interface.
- Many adapters can clutter the codebase if overused instead of fixing root interfaces.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Bridge** — similar decoupling, but bridges abstraction/implementation rather than incompatibilities.
- **Decorator** — also adds indirection, but decorators add behavior while keeping the interface.
- **Facade** — provides a simpler interface to a subsystem rather than adapting a specific class.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
