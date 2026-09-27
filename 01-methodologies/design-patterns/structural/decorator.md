---
file: decorator.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: DECORATOR
summary: Attach additional responsibilities to an object dynamically, at runtime, without modifying its class.
category: Structural
---

# Decorator

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Attach additional responsibilities to an object dynamically, at runtime, without modifying its class.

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

WRITE INFO: You need to add behavior such as logging, caching, timing, or security to an object. Subclassing to cover every combination is impractical and bloats the class hierarchy, and modifying the original class is not always possible or desirable.

### SECTION 02-SOLUTION

WRITE INFO: Wrap the original object in a Decorator class that implements the same interface and delegates to the wrapped object while adding its own behavior. Decorators can be stacked, composing behavior at runtime rather than statically at compile time.

### SECTION 03-STRUCTURE

WRITE INFO: - **Component** — the common interface shared by objects and decorators.
- **ConcreteComponent** — the object whose behavior is augmented.
- **Decorator** — holds a reference to a Component and forwards calls to it.
- **ConcreteDecorator** — adds specific behavior before/after delegating to the wrapped component.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use this when you need to add behavior dynamically without modifying the class.
- Use this when subclassing would generate an explosion of subclasses for each feature combination.
- Use this to add/remove responsibilities at runtime, transparently.
- Use this when you want to attach cross-cutting concerns such as logging, caching, or retries.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
class Text:
    def render(self) -> str:
        return "plain text"

# Base decorator wraps a component and keeps the same interface.
class Decorator(Text):
    def __init__(self, component: Text):
        self._c = component

class Upper(Decorator):
    def render(self) -> str:
        return self._c.render().upper()

def shout(inner: Text):
    class Tag(Decorator):
        def render(self) -> str:
            return f"<b>{inner.render()}</b>!!!"
    return Tag(inner)

# Compose behavior at runtime without touching the base class.
result = shout(Upper(Text()))
print(result.render())  # <b>PLAIN TEXT</b>!!!
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- More flexible than static inheritance for adding behavior at runtime.
- Avoids feature-heavy, deep class hierarchies.
- Supports stacking multiple responsibilities in any order.
- Keeps the Single Responsibility Principle: each decorator does one thing.

### Drawbacks
- Adds many small classes, complicating understanding and debugging.
- Subtle configuration errors (order/doubling of decorators) are hard to spot.
- Removing a specific behavior from a decorated chain is awkward.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Adapter** — changes an interface; the Decorator keeps it intact.
- **Composite** — a decorator structurally resembles a composite (both wrap objects).
- **Proxy** — similar wrapper structure, but a proxy controls access rather than adding behavior.
- **Factory Method** — often used to build decorated chains.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
