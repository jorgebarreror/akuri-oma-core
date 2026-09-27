# Builder

> **Category:** Creational
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Separate the construction of a complex object from its representation so the same construction process can produce different representations, building the object step by step with many optional parts.

## Problem
Some objects are hard to create because they have many configuration options — a report, a request, a pizza, a document, a database query. Passing all values through one long constructor is unreadable, error-prone, and forces callers to supply arguments they don't care about. Adding new options means either creating more constructor variants (telescoping constructors) or sprawling optional parameters.

## Solution
The Builder pattern moves construction into a separate builder object with one fluent method per optional part. The client calls only the methods it needs, and a final `build()` method assembles the ready object. This keeps constructors small, makes calls self-documenting, and lets different builders produce different representations of the same product.

## Structure / Participants
- **Builder:** object exposing fluent setup methods for each part plus a `build()` method.
- **Product:** the complex object being constructed.
- **Director (optional):** orchestrator that drives a known sequence of builder steps.
- **Client:** caller that chooses which configuration steps to invoke.

## Applicability
- Use when an object has many optional parts or configuration values.
- Use to avoid constructor telescoping with long parameter lists.
- Use when the same construction steps should produce different representations.
- Use when you want construction steps to be readable and self-documenting.
- Use in test fixtures and request/report builders to configure only relevant fields.

## Consequences

### Benefits
- Eliminates unwieldy constructors with many parameters.
- Makes complex object construction readable and self-documenting via method names.
- Builds immutable or partially configured objects safely.
- Reuses the same building process to create different variations.

### Drawbacks
- Adds extra classes and boilerplate.
- Requires the product to be designed to receive values gradually (often via a clean constructor/`build`).
- A plain factory is simpler when the object has few or no optional parts.

## Example (code)
```python
class Pizza:
    def __init__(self, size, cheese, pepperoni, mushrooms):
        self.size = size
        self.cheese = cheese
        self.pepperoni = pepperoni
        self.mushrooms = mushrooms

    def describe(self) -> str:
        return (f"{self.size} pizza, cheese={self.cheese}, "
                f"pepperoni={self.pepperoni}, mushrooms={self.mushrooms}")

class PizzaBuilder:
    def __init__(self, size: str):
        self.size = size
        self._cheese = True
        self._pepperoni = False
        self._mushrooms = False

    def cheese(self, yes: bool = True) -> "PizzaBuilder":
        self._cheese = yes
        return self

    def pepperoni(self, yes: bool = True) -> "PizzaBuilder":
        self._pepperoni = yes
        return self

    def mushrooms(self, yes: bool = True) -> "PizzaBuilder":
        self._mushrooms = yes
        return self

    def build(self) -> Pizza:
        return Pizza(self.size, self._cheese, self._pepperoni, self._mushrooms)

# Usage
veg = (PizzaBuilder("Large")
       .cheese()
       .mushrooms()
       .build())
print(veg.describe())    # Large pizza, cheese=True, pepperoni=False, mushrooms=True
```

## Related Patterns
- **Abstract Factory** builds a family of objects; Builder builds one complex object step by step.
- **Factory Method** returns a fully formed object in one call — Builder lets the caller configure it progressively.
- **Prototype** creates a copy of an existing complex object instead of rebuilding from scratch.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b