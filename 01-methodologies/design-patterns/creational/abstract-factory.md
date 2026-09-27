# Abstract Factory

> **Category:** Creational
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Provide an interface for creating families of related or dependent objects without specifying their concrete classes.

## Problem
A system often needs to assemble a set of objects that are designed to work together — e.g. a UI theme's buttons, panels and dialogs, or a platform's connection and serializer. If client code constructs each object independently, nothing stops it from mixing a Windows button with a macOS dialog, producing an inconsistent or broken product. Changing the whole family (switching theme, platform, or database vendor) then requires touching every construction site.

## Solution
The pattern defines an abstract factory interface with one creation method per related product type. Concrete factory classes implement that interface for a particular family or style. Client code holds a reference to an abstract factory and asks it for each object, so it always receives objects from one consistent family; swapping the family is just a matter of injecting a different concrete factory.

## Structure / Participants
- **Abstract Factory:** interface declaring the creation methods for each product type.
- **Concrete Factory:** implements the interface for a specific family, returning that family's concrete products.
- **Abstract Product:** interface for each kind of product.
- **Concrete Product:** the actual object one concrete factory returns for a given product type.
- **Client:** uses the abstract factory interface and is unaware of the concrete family in use.

## Applicability
- Use when a system should be independent of how its products are created, composed, and represented.
- Use when products come in families that must stay consistent (themes, platforms, vendors).
- Use when you want to configure the system with one of several families of products at runtime.
- Use when you want to enforce that components from the same family are used together.

## Consequences

### Benefits
- Guarantees products from one family are used together consistently.
- Isolates concrete product classes from client code.
- Makes switching product families easy — swap the injected factory.
- Promotes consistency across a suite of related objects.

### Drawbacks
- Hard to extend with a new product type — every concrete factory must be updated.
- Adds many interface/implementation classes, increasing complexity.
- Overkill when the system uses only a single family of objects.

## Example (code)
```python
from abc import ABC, abstractmethod

class Button(ABC):
    @abstractmethod
    def render(self) -> str: ...

class Panel(ABC):
    @abstractmethod
    def show(self) -> str: ...

class LightButton(Button):
    def render(self) -> str:
        return "Light button"

class DarkButton(Button):
    def render(self) -> str:
        return "Dark button"

class LightPanel(Panel):
    def show(self) -> str:
        return "Light panel"

class DarkPanel(Panel):
    def show(self) -> str:
        return "Dark panel"

class WidgetFactory(ABC):
    @abstractmethod
    def create_button(self) -> Button: ...
    @abstractmethod
    def create_panel(self) -> Panel: ...

class LightFactory(WidgetFactory):
    def create_button(self) -> Button:
        return LightButton()
    def create_panel(self) -> Panel:
        return LightPanel()

class DarkFactory(WidgetFactory):
    def create_button(self) -> Button:
        return DarkButton()
    def create_panel(self) -> Panel:
        return DarkPanel()

# Usage
def build_ui(factory: WidgetFactory) -> None:
    print(factory.create_button().render())
    print(factory.create_panel().show())

build_ui(LightFactory())   # consistent light family
build_ui(DarkFactory())    # consistent dark family
```

## Related Patterns
- **Factory Method** is often used to implement the individual creation methods inside each concrete factory.
- **Builder** assembles a complex object step by step and can be combined with an Abstract Factory.
- **Prototype** can be used by a factory to clone instances instead of building new ones.
- **Singleton** may represent a family such that only one factory instance exists per family.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b