# Command

> **Category:** Behavioral
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Encapsulate a request as an object so it can be parameterized, queued, logged, and made undoable or redoable.

## Problem
Sending a request directly couples the invoker to a specific receiver and its method. Operations that need to be queued, logged, retried, or reversed become impractical because a plain function call cannot easily be stored, delayed, or undone.

## Solution
Turn each request into a `Command` object with an `execute` method (and optionally `undo`). The invoker stores and triggers commands without knowing the receiver's details. Commands can be queued, recorded for undo/redo, or grouped into composite operations.

## Structure / Participants
- **Command (interface):** Declares `execute` (and `undo`).
- **ConcreteCommand:** Binds a receiver action to the interface.
- **Receiver:** The object that actually performs the work.
- **Invoker:** Holds a command and triggers it.
- **Client:** Creates commands and assigns them to the invoker.

## Applicability
- Use when an operation should be parameterized and triggered separately from its execution.
- Use to implement undo/redo, macros, or multi-level operations.
- Use when requests must be queued, scheduled, or logged.
- Use to decouple the requester from the object performing the action.

## Consequences
### Benefits
- Decouples the sender of a request from its executor.
- Enables undo/redo and queuing of operations.
- Commands can be easily extended; the invoker need not change.
- Supports composite commands and transaction-like semantics.

### Drawbacks
- Adds many small classes, increasing complexity.
- Undo logic can be tricky for long or overlapping sequences.
- Passing state into commands requires care to avoid oversized objects.

## Example (code)
```python
class Light:
    def on(self):
        print("Light is ON")

    def off(self):
        print("Light is OFF")


class Command:
    def execute(self): raise NotImplementedError
    def undo(self): raise NotImplementedError


class TurnOn(Command):
    def __init__(self, light):
        self.light = light

    def execute(self):
        self.light.on()

    def undo(self):
        self.light.off()


class TurnOff(Command):
    def __init__(self, light):
        self.light = light

    def execute(self):
        self.light.off()

    def undo(self):
        self.light.on()


class RemoteControl:
    def __init__(self):
        self.history = []

    def press(self, cmd):
        cmd.execute()
        self.history.append(cmd)

    def undo(self):
        if self.history:
            self.history.pop().undo()


light = Light()
remote = RemoteControl()
remote.press(TurnOn(light))
remote.press(TurnOff(light))
remote.undo()
remote.undo()
```
Output:
```
Light is ON
Light is OFF
Light is ON
Light is OFF
```

## Related Patterns
- **Memento:** Can store the state needed for undo, complementing Command's undo behavior.
- **Chain of Responsibility:** Each link may handle a request; Command records a single request for later execution.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b