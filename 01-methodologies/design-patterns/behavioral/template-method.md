# Template Method

> **Category:** Behavioral
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Define the skeleton of an algorithm in a base method while letting subclasses override specific steps, so the overall structure stays the same while implementations of individual steps differ.

## Problem
When several algorithms share the same sequence of steps but differ in how each step is performed, duplicating the shared flow across classes leads to copy-paste errors and inconsistent behavior.

## Solution
The abstract class defines a `template_method` that calls a fixed sequence of steps, some implemented by the base and some left abstract or overridable. Subclasses supply the variable steps, giving each algorithm its own flavor while reusing the shared skeleton.

## Structure / Participants
- **AbstractClass:** Defines the template method and the fixed step order; declares abstract or hook steps.
- **ConcreteClass:** Implements the variable steps.
- **Client:** Calls the template method on a concrete class.

## Applicability
- Use when several classes implement the same algorithm steps with different details.
- Use to reuse a common flow and avoid duplicated skeleton code.
- Use to enforce an invariant sequence that subclasses must not reorder.
- Use when only some steps vary between implementations and hooks are needed for optional behavior.

## Consequences
### Benefits
- Reuses shared code and enforces a consistent algorithm structure.
- Encourages the Open/Closed Principle — new behavior comes from new subclasses.
- Steps can be fine-tuned without changing shared logic.

### Drawbacks
- Class hierarchies become rigid; changing the skeleton affects all subclasses.
- Small algorithm variations force many little subclasses.
- Can violate the Liskov Substitution Principle if hooks behave unexpectedly.

## Example (code)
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

## Related Patterns
- **Strategy:** Uses composition to delegate a whole algorithm; Template Method uses inheritance to override steps.
- **Factory Method:** Template Method often calls factory methods to create needed objects.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b