---
file: mediator.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: MEDIATOR
summary: Reduce chaotic, direct many-to-many communication between objects by introducing a mediator that centralizes and coordinates their interactions.
category: Behavioral
---

# Mediator

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Reduce chaotic, direct many-to-many communication between objects by introducing a mediator that centralizes and coordinates their interactions.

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

WRITE INFO: In a system where many components talk to each other (such as a chat room full of users), direct links create a dense, tangled network of dependencies. Adding or changing a participant means updating all its connections, and interactions become hard to trace.

### SECTION 02-SOLUTION

WRITE INFO: Introduce a mediator object that sits between the components. Instead of talking to each other directly, components notify the mediator, which decides how to route or broadcast the message. All communication flows through one hub, keeping participants decoupled.

### SECTION 03-STRUCTURE

WRITE INFO: - **Mediator (interface):** Declares the communication method used by colleagues.
- **ConcreteMediator:** Coordinates colleagues and routes messages between them.
- **Colleague (interface):** Declares the `send` method colleagues use to reach the mediator.
- **ConcreteColleague:** A participant that sends and receives via the mediator.
- **Client:** Sets up the mediator and the colleagues.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when many objects communicate directly and the wiring is getting complex.
- Use to centralize control of a set of interacting components.
- Use when you want to reuse components in different arrangements.
- Use for coordinating systems like chat rooms, form controls, or message buses.

### SECTION 05-EXAMPLE

WRITE INFO: example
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

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Reduces coupling and simplifies many-to-many interactions.
- Centralizes control and makes interaction logic easier to trace and reuse.
- Colleagues become individually reusable and testable.
- Simplifies adding new participants.

### Drawbacks
- The mediator can become a god object concentrating too much logic.
- Communication is centralized, so a mediator bottleneck can hurt performance.
- Two-phase exchanges between mediator and colleagues add indirection.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Observer:** Both decouple interaction; Mediator centralizes, Observer broadcasts.
- **Facade:** Facade structures a subsystem for clients; Mediator coordinates distributed objects inside a subsystem.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
