---
file: strategy.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: STRATEGY
summary: Select an algorithm at runtime from a family of interchangeable algorithms for the same task, letting the client choose behavior without changing the surroun...
category: Behavioral
---

# Strategy

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Select an algorithm at runtime from a family of interchangeable algorithms for the same task, letting the client choose behavior without changing the surrounding code.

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

WRITE INFO: Using conditional statements to switch between algorithms (for example different payment gateways, sorting methods, or pricing rules) makes code hard to maintain, violates the Open/Closed Principle, and bloats a class as new variants appear.

### SECTION 02-SOLUTION

WRITE INFO: Define a common strategy interface and move each algorithm into its own class implementing it. The context holds a reference to a strategy and delegates the task to it, so the client can swap algorithms at runtime by replacing the strategy object.

### SECTION 03-STRUCTURE

WRITE INFO: - **Strategy (interface):** Declares a common method that all algorithms implement.
- **ConcreteStrategy:** A family of classes, each encapsulating one algorithm.
- **Context:** Holds a reference to a strategy and delegates work to it.
- **Client:** Configures the context with a concrete strategy.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when several algorithms or rules exist for the same task and should be interchangeable.
- Use when behavior should be selectable at runtime (e.g. payment gateways, tax calculations).
- Use to replace long conditionals that dispatch on a type or mode.
- Use when a class has bulky, hard-to-test branching logic.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
class PaymentGateway:
    def pay(self, amount): raise NotImplementedError


class PayPal(PaymentGateway):
    def pay(self, amount):
        print(f"Paid {amount} via PayPal")


class Stripe(PaymentGateway):
    def pay(self, amount):
        print(f"Paid {amount} via Stripe")


class Checkout:
    def __init__(self, gateway: PaymentGateway):
        self.gateway = gateway

    def set_gateway(self, gateway):
        self.gateway = gateway

    def pay(self, amount):
        self.gateway.pay(amount)


checkout = Checkout(PayPal())
checkout.pay(10.50)
checkout.set_gateway(Stripe())
checkout.pay(24.99)
```
Output:
```
Paid 10.5 via PayPal
Paid 24.99 via Stripe
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Algorithms are interchangeable at runtime.
- Complies with the Open/Closed Principle — new strategies extend, not modify.
- Isolates algorithm details, improving testability and reusability.
- Removes large conditional blocks.

### Drawbacks
- Increases the number of classes.
- Clients must know the differences between strategies to choose correctly.
- A context that rarely switches strategies pays overhead for flexibility it does not use.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **State:** Swaps behavior on internal state changes, whereas Strategy swaps on explicit client selection.
- **Template Method:** Defines behavior once and lets subclasses override steps; Strategy composes behavior instead.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
