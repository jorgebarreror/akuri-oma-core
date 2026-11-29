---
file: visitor.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: VISITOR
summary: Add new operations to existing objects without modifying them, useful when many unrelated operations apply to the same set of object structures.
category: Behavioral
---

# Visitor

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Add new operations to existing objects without modifying them, useful when many unrelated operations apply to the same set of object structures.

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

WRITE INFO: When several unrelated operations must be performed on the same object structures, adding each operation as a method bloats the classes and forces them to change every time a new operation appears, violating the Open/Closed Principle.

### SECTION 02-SOLUTION

WRITE INFO: Separate the operations from the objects they act on. Each element accepts a visitor, and the visitor implements an operation variant per element type. To add a new operation, you add a new visitor class without touching the element classes.

### SECTION 03-STRUCTURE

WRITE INFO: - **Visitor (interface):** Declares a visit method for (at least one) concrete element type.
- **ConcreteVisitor:** Implements one operation across all element types.
- **Element (interface):** Declares an `accept` method taking a visitor.
- **ConcreteElement:** Implements `accept` by calling the visitor's matching method.
- **Client:** Creates visitors and applies them to the object structure.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when many distinct, unrelated operations are performed on the same object set.
- Use to add new behavior without modifying existing element classes.
- Use when the element structure is stable but operations change frequently.
- Use to keep related operations together in one visitor class.

### SECTION 05-EXAMPLE

WRITE INFO: example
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

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Complies with the Open/Closed Principle — operations extend without modifying elements.
- Co-locates related operations in a single visitor class.
- Works well with composite and collection structures.
- Centralizes behavior across a class hierarchy.

### Drawbacks
- Adding a new element type requires updating every visitor.
- Encapsulation can be breached because visitors may need internal element state.
- The double-dispatch mechanics add indirection and complexity.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Composite:** Visitors pair well with composite structures to traverse and operate on all nodes.
- **Iterator:** An iterator can drive a visitor over a collection's elements.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
