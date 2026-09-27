# Observer

> **Category:** Behavioral
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Define a one-to-many dependency between objects so that when one object changes state, all its dependents (subscribers) are notified and updated automatically.

## Problem
When multiple objects need to stay in sync with the state of another object, tightly coupling them to it makes each notify update manual, error-prone, and hard to extend. Adding a new dependent requires changing the subject's code, and direct polling wastes resources.

## Solution
The subject (observable) keeps a list of its observers and exposes methods to attach/detach them. Whenever its state changes, it broadcasts a notification to every registered observer. Observers expose a common `update` interface so the subject knows nothing about their concrete types — only that they have subscribed.

## Structure / Participants
- **Subject (Observable):** Holds the list of observers and notifies them of state changes.
- **Observer (interface):** Declares the `update` method that the subject calls.
- **ConcreteObservers:** Implement `update` to react to the subject's notifications.
- **Client:** Configures which observers are attached to which subjects.

## Applicability
- Use when an object should notify other objects without coupling to their internals.
- Use when multiple views or handlers must stay consistent with a shared model.
- Use when the set of dependents changes dynamically at runtime.
- Use in event-driven systems, publish/subscribe, and UI updates.

## Consequences
### Benefits
- Loose coupling between subject and observers.
- Supports broadcast communication and dynamic subscription.
- Observers can be added or removed without changing the subject.
- Shared notification logic is centralized in the subject.

### Drawbacks
- Observers are notified in an undefined order, which can cause unexpected interactions.
- A poorly managed list can leak memory if observers are never detached.
- Notification storms can hurt performance when many observers react eagerly.

## Example (code)
```python
class Subject:
    def __init__(self, state=0):
        self._observers = []
        self._state = state

    def attach(self, obs):
        self._observers.append(obs)

    def detach(self, obs):
        self._observers.remove(obs)

    def set_state(self, state):
        self._state = state
        for obs in self._observers:
            obs.update(self._state)


class Logger:
    def update(self, state):
        print(f"[log] state changed to {state}")


class Notifier:
    def update(self, state):
        print(f"[notify] pushed update: {state}")


subject = Subject()
subject.attach(Logger())
subject.attach(Notifier())
subject.set_state(42)
subject.set_state(100)
```
Output:
```
[log] state changed to 42
[notify] pushed update: 42
[log] state changed to 100
[notify] pushed update: 100
```

## Related Patterns
- **Mediator:** Centralizes communication instead of broadcast; can complement Observer.
- **Model-View-Controller (MVC):** Built on observer relationships between model and views.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b