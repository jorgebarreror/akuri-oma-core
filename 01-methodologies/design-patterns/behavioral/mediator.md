# Mediator

> **Category:** Behavioral
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Reduce chaotic, direct many-to-many communication between objects by introducing a mediator that centralizes and coordinates their interactions.

## Problem
In a system where many components talk to each other (such as a chat room full of users), direct links create a dense, tangled network of dependencies. Adding or changing a participant means updating all its connections, and interactions become hard to trace.

## Solution
Introduce a mediator object that sits between the components. Instead of talking to each other directly, components notify the mediator, which decides how to route or broadcast the message. All communication flows through one hub, keeping participants decoupled.

## Structure / Participants
- **Mediator (interface):** Declares the communication method used by colleagues.
- **ConcreteMediator:** Coordinates colleagues and routes messages between them.
- **Colleague (interface):** Declares the `send` method colleagues use to reach the mediator.
- **ConcreteColleague:** A participant that sends and receives via the mediator.
- **Client:** Sets up the mediator and the colleagues.

## Applicability
- Use when many objects communicate directly and the wiring is getting complex.
- Use to centralize control of a set of interacting components.
- Use when you want to reuse components in different arrangements.
- Use for coordinating systems like chat rooms, form controls, or message buses.

## Consequences
### Benefits
- Reduces coupling and simplifies many-to-many interactions.
- Centralizes control and makes interaction logic easier to trace and reuse.
- Colleagues become individually reusable and testable.
- Simplifies adding new participants.

### Drawbacks
- The mediator can become a god object concentrating too much logic.
- Communication is centralized, so a mediator bottleneck can hurt performance.
- Two-phase exchanges between mediator and colleagues add indirection.

## Example (code)
```python
class Mediator:
    def send(self, message, sender): raise NotImplementedError
    def join(self, participant): raise NotImplementedError


class ChatRoom(Mediator):
    def __init__(self):
        self.participants = []

    def join(self, participant):
        participant.room = self
        self.participants.append(participant)

    def send(self, message, sender):
        for p in self.participants:
            if p is not sender:
                p.receive(sender.name, message)


class User:
    def __init__(self, name):
        self.name = name
        self.room = None

    def send(self, message):
        self.room.send(message, self)

    def receive(self, sender, message):
        print(f"{self.name} got '{message}' from {sender}")


room = ChatRoom()
alice = User("Alice")
bob = User("Bob")
room.join(alice)
room.join(bob)
alice.send("Hello, Bob!")
bob.send("Hi, Alice!")
```
Output:
```
Bob got 'Hello, Bob!' from Alice
Alice got 'Hi, Alice!' from Bob
```

## Related Patterns
- **Observer:** Both decouple interaction; Mediator centralizes, Observer broadcasts.
- **Facade:** Facade structures a subsystem for clients; Mediator coordinates distributed objects inside a subsystem.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b