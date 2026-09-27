# Bridge

> **Category:** Structural
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Decouple an abstraction from its implementation so the two can vary independently.

## Problem
When an abstraction permanently binds to one implementation, extending either dimension requires multiplying classes. A shape abstraction with color implementations quickly needs a class per combination (RedCircle, BlueCircle, RedSquare, ...), and any new shape or color touches many classes.

## Solution
Split the class into two hierarchies connected by composition: an Abstraction (the high-level concept) holds a reference to an Implementor (the low-level engine). The abstraction delegates operations to the implementor object it is given, so either side can change or grow without affecting the other.

## Structure / Participants
- **Abstraction** — the high-level control layer that delegates to an Implementor.
- **RefinedAbstraction** — a specialization of the Abstraction.
- **Implementor** — the low-level interface the Abstraction depends on.
- **ConcreteImplementor** — a concrete implementation that can be swapped independently.

## Applicability
- Use this when you want to avoid a permanent binding between abstraction and implementation.
- Use this when a class can vary along two independent dimensions.
- Use this when you want to swap implementations at runtime.
- Use this to avoid class explosion from combinatorial subclassing.

## Consequences
### Benefits
- Abstraction and implementation evolve independently.
- Prevents combinatorial explosion of classes.
- Implementation can be switched at runtime by composing a different implementor.
- Improves extensibility along both axes.

### Drawbacks
- Adds indirection and a more complex initial design.
- Requires identifying the stable abstractions up front, which is not always obvious.
- Overkill when the system has only one implementation or when dimensions do not vary.

## Example (code)
```python
# Implementor: low-level rendering engine.
class Renderer:
    def render(self, shape: str) -> str:
        raise NotImplementedError

class Vector(Renderer):
    def render(self, shape: str) -> str:
        return f"Vector {shape}"

class Raster(Renderer):
    def render(self, shape: str) -> str:
        return f"Raster {shape}"

# Abstraction: high-level concept, delegated to whichever renderer is given.
class Shape:
    def __init__(self, renderer: Renderer):
        self._r = renderer
    def draw(self) -> str:
        return self._r.render(self.name())
    def name(self) -> str:
        raise NotImplementedError

class Circle(Shape):
    def name(self) -> str:
        return "Circle"

class Square(Shape):
    def name(self) -> str:
        return "Square"

# Abstraction and implementation vary independently at runtime:
for shape in (Circle(Vector()), Square(Raster())):
    print(shape.draw())  # Vector Circle / Raster Square
```

## Related Patterns
- **Adapter** — makes interfaces compatible; the Bridge separates abstractions, not incompatibilities.
- **Abstract Factory** — often creates the concrete implementors bound into a Bridge.
- **Strategy** — similar decoupling, but Strategy switches algorithms on a single concept.
- **Flyweight** — can share implementor objects across abstractions.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b