# Service Layer

> **Category:** Architecture
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Define a boundary of application operations — a set of named use-case services that coordinate domain objects and infrastructure to fulfil business tasks, giving clients a clean, uniform API to the application.

## Problem
Without a defined service boundary, business operations get scattered across controllers, domain objects, and data-access code. Clients call whatever they like, business rules are duplicated, transactions are unevenly handled, and the set of operations an application actually supports is invisible.

## Solution
Introduce a Service Layer exposing a set of use cases as operations (e.g., `PlaceOrder`, `GetCustomerHistory`). Each service method orchestrates the required domain objects and repositories, applies business rules, and manages the transaction/unit-of-work boundary. Clients (controllers, UIs, APIs) talk only to services, never directly to repositories or domain internals.

## Structure / Components
- **Service / Application service** — a class of operations representing a use case.
- **Use-case methods** — the operations exposed to clients (`PlaceOrder`, `RedeemCoupon`).
- **Domain model** — the entities and rules the service coordinates.
- **Repositories / infrastructure** — persistence and external systems used by the service.
- **Transaction boundary** — the scope within which a service operation commits or rolls back.
- **Clients** — controllers, UIs, tests, and other callers of the service API.

## Applicability
- Use when you want a well-defined set of application operations clients can rely on.
- Use when business logic must be consolidated in one place rather than scattered in controllers.
- Use when you need a consistent transaction and unit-of-work boundary per use case.
- Use when multiple clients (REST, CLI, mobile) should share the same application logic.

## Consequences

### Benefits
- A clear, discoverable API of application capabilities.
- Consolidates business rules and prevents leaky, duplicated logic.
- Centralized transaction and authorization boundaries.
- Fits cleanly between presentation and infrastructure layers; highly testable.

### Drawbacks
- Can become a place for "fat" services if responsibility is not kept focused.
- Adds an indirection layer for trivial operations.
- Risk of becoming an anemic facade if domain logic is hoisted out of the domain model.
- Over-abstraction can obscure what each service actually does.

## Example (code or description)
```python
class OrderService:
    def __init__(self, repo: OrderRepository, inventory: InventoryService, uow):
        ...

    def place_order(self, customer_id: int, items: list) -> Order:
        with self.uow:                       # transaction boundary
            order = Order(customer_id=customer_id)
            for item in items:
                self.inventory.reserve(item.sku, item.qty)   # external system
                order.add_line(item.sku, item.qty)
            self.repo.add(order)             # persistence via repository
        return order                         # service returns the outcome

    def get_customer_history(self, customer_id: int) -> list:
        return self.repo.history_for(customer_id)
```
Controllers and external clients call only `OrderService operations; the domain rules, inventory coordination, transaction, and persistence are all contained inside the service boundary.

## Related Patterns
- Layered Architecture (the service layer sits between presentation and domain)
- Repository (accessed by services for data access)
- Dependency Injection (services receive their collaborators)
- CQRS (write commands are often implemented as service operations)

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b