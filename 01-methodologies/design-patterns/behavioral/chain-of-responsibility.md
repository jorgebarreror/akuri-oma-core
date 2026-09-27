# Chain of Responsibility

> **Category:** Behavioral
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Pass a request along a chain of handlers until one of them handles it, when the handler that should process it is not known in advance.

## Problem
When several handlers could process a request, hard-coding the dispatch with conditionals couples the sender to every possible handler and is brittle when the chain grows or the rules change.

## Solution
Each handler holds a reference to its successor. A request is passed down the chain; each handler decides whether to process it or forward it to the next. The sender only knows the head of the chain, not which handler will ultimately act.

## Structure / Participants
- **Handler (interface):** Declares `set_next` and `handle`.
- **ConcreteHandler:** Decides whether to process a request or forward it.
- **Client:** Builds the chain and submits the first request.

## Applicability
- Use when multiple objects might handle a request and the handler is unknown at runtime.
- Use to decouple the sender from specific receivers.
- Use when the set of handlers or their order may change over time.
- Use for request filtering, approval workflows, and logging pipelines.

## Consequences
### Benefits
- Reduced coupling between sender and handlers.
- Handlers and their order can be added or changed dynamically.
- Responsibility is distributed dynamically.
- Follows the Single Responsibility and Open/Closed Principles.

### Drawbacks
- A request may go unhandled if no handler in the chain processes it.
- Chains can become hard to debug and reason about.
- Performance can degrade on long chains when requests traverse many links.

## Example (code)
```python
class Handler:
    def set_next(self, nxt):
        self.next = nxt
        return nxt

    def handle(self, request): raise NotImplementedError


class BasicSupport(Handler):
    def handle(self, request):
        if request < 10:
            print("BasicSupport handled the ticket")
        else:
            self.next.handle(request)


class SeniorSupport(Handler):
    def handle(self, request):
        if request < 100:
            print("SeniorSupport handled the ticket")
        else:
            self.next.handle(request)


class Manager(Handler):
    def handle(self, request):
        print("Manager handled the ticket")


basic = BasicSupport().set_next(SeniorSupport().set_next(Manager()))
for severity in (3, 50, 500):
    basic.handle(severity)
```
Output:
```
BasicSupport handled the ticket
SeniorSupport handled the ticket
Manager handled the ticket
```

## Related Patterns
- **Command:** Creator may place commands into a chain for command processing.
- **Decorator:** Also links objects into a chain dynamically; used for attaching responsibilities.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b