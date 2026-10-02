---
file: template-method.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: TEMPLATE_METHOD
summary: Define the skeleton of an algorithm in a base method while letting subclasses override specific steps, so the overall structure stays the same while implemen...
category: Behavioral
---

# Template Method

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Define the skeleton of an algorithm in a base method while letting subclasses override specific steps, so the overall structure stays the same while implementations of individual steps differ.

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

WRITE INFO: When several algorithms share the same sequence of steps but differ in how each step is performed, duplicating the shared flow across classes leads to copy-paste errors and inconsistent behavior.

### SECTION 02-SOLUTION

WRITE INFO: The abstract class defines a `template_method` that calls a fixed sequence of steps, some implemented by the base and some left abstract or overridable. Subclasses supply the variable steps, giving each algorithm its own flavor while reusing the shared skeleton.

### SECTION 03-STRUCTURE

WRITE INFO: - **AbstractClass:** Defines the template method and the fixed step order; declares abstract or hook steps.
- **ConcreteClass:** Implements the variable steps.
- **Client:** Calls the template method on a concrete class.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when several classes implement the same algorithm steps with different details.
- Use to reuse a common flow and avoid duplicated skeleton code.
- Use to enforce an invariant sequence that subclasses must not reorder.
- Use when only some steps vary between implementations and hooks are needed for optional behavior.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
class Beverage:
    def prepare(self):
        self.boil_water()
        self.brew()
        self.pour_in_cup()
        self.add_condiments()

    def boil_water(self):
        print("Boiling water")

    def pour_in_cup(self):
        print("Pouring into cup")

    def brew(self): raise NotImplementedError
    def add_condiments(self): raise NotImplementedError


class Tea(Beverage):
    def brew(self):
        print("Steeping the tea")

    def add_condiments(self):
        print("Adding lemon")


class Coffee(Beverage):
    def brew(self):
        print("Dripping coffee through filter")

    def add_condiments(self):
        print("Adding sugar and milk")


Tea().prepare()
print()
Coffee().prepare()
```
Output:
```
Boiling water
Steeping the tea
Pouring into cup
Adding lemon

Boiling water
Dripping coffee through filter
Pouring into cup
Adding sugar and milk
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Reuses shared code and enforces a consistent algorithm structure.
- Encourages the Open/Closed Principle — new behavior comes from new subclasses.
- Steps can be fine-tuned without changing shared logic.

### Drawbacks
- Class hierarchies become rigid; changing the skeleton affects all subclasses.
- Small algorithm variations force many little subclasses.
- Can violate the Liskov Substitution Principle if hooks behave unexpectedly.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Strategy:** Uses composition to delegate a whole algorithm; Template Method uses inheritance to override steps.
- **Factory Method:** Template Method often calls factory methods to create needed objects.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
