# Factory Method

> **Category:** Creational
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Define an interface for creating an object, but let subclasses or a configurable factory decide which concrete class to instantiate, deferring object creation to runtime.

## Problem
Client code often needs to create objects whose exact type is only known at runtime — based on user input, configuration, or data read from a file or network. Hard-coding `if`/`else` chains that `return` different concrete classes couples the client to every concrete type and forces changes to client code whenever a new type is added.

## Solution
The pattern introduces a factory method — a single place that takes a discriminating input (a string, enum, or type token) and returns an instance of the appropriate concrete class. The client only depends on the shared abstract interface; it never names concrete classes directly. New types are added by extending the factory, not by touching client code.

## Structure / Participants
- **Product (interface/base class):** defines the common contract all created objects share.
- **Concrete Products:** the actual classes the factory returns.
- **Creator / Factory:** the function or method that receives the discriminator and constructs the right product.

## Applicability
- Use when the exact type of object to create is only decided at runtime.
- Use to centralize creation logic that otherwise spreads through the codebase in conditionals.
- Use when you want clients to depend on abstractions rather than concrete classes.
- Use when adding new product types should not require modifying existing client code.

## Consequences

### Benefits
- Decouples client code from concrete product classes.
- Concentrates all creation logic in one place (easy to audit and extend).
- Eases testing by allowing clients to be fed fake or stub products.
- Open for extension — new products slot in without rewriting callers.

### Drawbacks
- Adds a layer of indirection for simple cases where direct construction would suffice.
- The factory can grow into a large switch-like construct for many product types.
- Slightly obscures which concrete class is actually being created.

## Example (code)
```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def draw(self) -> str: ...

class Circle(Shape):
    def draw(self) -> str:
        return "Drawing a circle"

class Square(Shape):
    def draw(self) -> str:
        return "Drawing a square"

class Triangle(Shape):
    def draw(self) -> str:
        return "Drawing a triangle"

def shape_factory(kind: str) -> Shape:
    types = {"circle": Circle, "square": Square, "triangle": Triangle}
    return types[kind]()

# Usage
for kind in ("circle", "triangle", "square"):
    shape = shape_factory(kind)      # type decided at runtime
    print(shape.draw())
```

## Related Patterns
- **Abstract Factory** groups several related Factory Methods that share a common theme.
- **Builder** is useful when the constructed object has many configuration steps rather than being chosen from a set.
- **Prototype** clones an existing instance instead of constructing through a factory.
- **Singleton** can be wrapped around a factory to create unique shared instances.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b