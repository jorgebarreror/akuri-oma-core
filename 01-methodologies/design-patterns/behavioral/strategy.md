# Strategy

> **Category:** Behavioral
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Select an algorithm at runtime from a family of interchangeable algorithms for the same task, letting the client choose behavior without changing the surrounding code.

## Problem
Using conditional statements to switch between algorithms (for example different payment gateways, sorting methods, or pricing rules) makes code hard to maintain, violates the Open/Closed Principle, and bloats a class as new variants appear.

## Solution
Define a common strategy interface and move each algorithm into its own class implementing it. The context holds a reference to a strategy and delegates the task to it, so the client can swap algorithms at runtime by replacing the strategy object.

## Structure / Participants
- **Strategy (interface):** Declares a common method that all algorithms implement.
- **ConcreteStrategy:** A family of classes, each encapsulating one algorithm.
- **Context:** Holds a reference to a strategy and delegates work to it.
- **Client:** Configures the context with a concrete strategy.

## Applicability
- Use when several algorithms or rules exist for the same task and should be interchangeable.
- Use when behavior should be selectable at runtime (e.g. payment gateways, tax calculations).
- Use to replace long conditionals that dispatch on a type or mode.
- Use when a class has bulky, hard-to-test branching logic.

## Consequences
### Benefits
- Algorithms are interchangeable at runtime.
- Complies with the Open/Closed Principle — new strategies extend, not modify.
- Isolates algorithm details, improving testability and reusability.
- Removes large conditional blocks.

### Drawbacks
- Increases the number of classes.
- Clients must know the differences between strategies to choose correctly.
- A context that rarely switches strategies pays overhead for flexibility it does not use.

## Example (code)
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

## Related Patterns
- **State:** Swaps behavior on internal state changes, whereas Strategy swaps on explicit client selection.
- **Template Method:** Defines behavior once and lets subclasses override steps; Strategy composes behavior instead.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b