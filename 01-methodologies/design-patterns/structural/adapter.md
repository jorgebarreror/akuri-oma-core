# Adapter

> **Category:** Structural
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Convert the interface of a class into another interface that clients expect, so that incompatible interfaces can work together.

## Problem
Two components have incompatible interfaces: existing code expects one method signature while a new class exposes a different one. Rewriting either side is costly, risky, or not possible. Without a bridge, the two pieces cannot interoperate.

## Solution
Introduce an Adapter object that wraps the incompatible class ("adaptee") and exposes the target interface expected by the client. The client talks only to the Adapter, which translates client calls into the adaptee's actual method calls. This lets old code integrate with a new system without modifying either side.

## Structure / Participants
- **Target** — the interface that clients expect.
- **Client** — collaborates with Target objects.
- **Adapter** — implements Target and wraps an Adaptee, translating calls.
- **Adaptee** — the existing, incompatible class whose interface is adapted.

## Applicability
- Use this when you want to reuse an existing class whose interface does not match what you need.
- Use this when integrating legacy or third-party code into a new system.
- Use this to unify a group of otherwise similar classes behind one common interface.
- Use this when you want a class that cannot be subclassed or modified to conform to a target interface.

## Consequences
### Benefits
- Lets incompatible classes integrate without changing either of them.
- Increases reusability of existing classes (legacy and third-party code).
- Adds an indirection layer that decouples client code from concrete implementations.

### Drawbacks
- Adds an extra layer of indirection, which can introduce slight overhead.
- Can dilute the adaptee's own specialized interface.
- Many adapters can clutter the codebase if overused instead of fixing root interfaces.

## Example (code)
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

## Related Patterns
- **Bridge** — similar decoupling, but bridges abstraction/implementation rather than incompatibilities.
- **Decorator** — also adds indirection, but decorators add behavior while keeping the interface.
- **Facade** — provides a simpler interface to a subsystem rather than adapting a specific class.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b