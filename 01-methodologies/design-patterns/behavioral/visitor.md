# Visitor

> **Category:** Behavioral
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Add new operations to existing objects without modifying them, useful when many unrelated operations apply to the same set of object structures.

## Problem
When several unrelated operations must be performed on the same object structures, adding each operation as a method bloats the classes and forces them to change every time a new operation appears, violating the Open/Closed Principle.

## Solution
Separate the operations from the objects they act on. Each element accepts a visitor, and the visitor implements an operation variant per element type. To add a new operation, you add a new visitor class without touching the element classes.

## Structure / Participants
- **Visitor (interface):** Declares a visit method for (at least one) concrete element type.
- **ConcreteVisitor:** Implements one operation across all element types.
- **Element (interface):** Declares an `accept` method taking a visitor.
- **ConcreteElement:** Implements `accept` by calling the visitor's matching method.
- **Client:** Creates visitors and applies them to the object structure.

## Applicability
- Use when many distinct, unrelated operations are performed on the same object set.
- Use to add new behavior without modifying existing element classes.
- Use when the element structure is stable but operations change frequently.
- Use to keep related operations together in one visitor class.

## Consequences
### Benefits
- Complies with the Open/Closed Principle — operations extend without modifying elements.
- Co-locates related operations in a single visitor class.
- Works well with composite and collection structures.
- Centralizes behavior across a class hierarchy.

### Drawbacks
- Adding a new element type requires updating every visitor.
- Encapsulation can be breached because visitors may need internal element state.
- The double-dispatch mechanics add indirection and complexity.

## Example (code)
```python
class Shape:
    def accept(self, visitor): raise NotImplementedError


class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def accept(self, visitor):
        visitor.visit_circle(self)


class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def accept(self, visitor):
        visitor.visit_rectangle(self)


class AreaVisitor:
    def visit_circle(self, c):
        print(f"Circle area: {3.14159 * c.radius ** 2:.2f}")

    def visit_rectangle(self, r):
        print(f"Rectangle area: {r.width * r.height}")


class DescriptionVisitor:
    def visit_circle(self, c):
        print(f"a circle of radius {c.radius}")

    def visit_rectangle(self, r):
        print(f"a {r.width}x{r.height} rectangle")


shapes = [Circle(5), Rectangle(4, 6)]
for v in (AreaVisitor(), DescriptionVisitor()):
    for s in shapes:
        s.accept(v)
```
Output:
```
Circle area: 78.54
Rectangle area: 24
a circle of radius 5
a 4x6 rectangle
```

## Related Patterns
- **Composite:** Visitors pair well with composite structures to traverse and operate on all nodes.
- **Iterator:** An iterator can drive a visitor over a collection's elements.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b