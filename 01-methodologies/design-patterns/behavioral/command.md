---
file: command.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: COMMAND
summary: Encapsulate a request as an object so it can be parameterized, queued, logged, and made undoable or redoable.
category: Behavioral
---

# Command

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Encapsulate a request as an object so it can be parameterized, queued, logged, and made undoable or redoable.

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

WRITE INFO: Sending a request directly couples the invoker to a specific receiver and its method. Operations that need to be queued, logged, retried, or reversed become impractical because a plain function call cannot easily be stored, delayed, or undone.

### SECTION 02-SOLUTION

WRITE INFO: Turn each request into a `Command` object with an `execute` method (and optionally `undo`). The invoker stores and triggers commands without knowing the receiver's details. Commands can be queued, recorded for undo/redo, or grouped into composite operations.

### SECTION 03-STRUCTURE

WRITE INFO: - **Command (interface):** Declares `execute` (and `undo`).
- **ConcreteCommand:** Binds a receiver action to the interface.
- **Receiver:** The object that actually performs the work.
- **Invoker:** Holds a command and triggers it.
- **Client:** Creates commands and assigns them to the invoker.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when an operation should be parameterized and triggered separately from its execution.
- Use to implement undo/redo, macros, or multi-level operations.
- Use when requests must be queued, scheduled, or logged.
- Use to decouple the requester from the object performing the action.

### SECTION 05-EXAMPLE

WRITE INFO: example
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

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Decouples the sender of a request from its executor.
- Enables undo/redo and queuing of operations.
- Commands can be easily extended; the invoker need not change.
- Supports composite commands and transaction-like semantics.

### Drawbacks
- Adds many small classes, increasing complexity.
- Undo logic can be tricky for long or overlapping sequences.
- Passing state into commands requires care to avoid oversized objects.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Memento:** Can store the state needed for undo, complementing Command's undo behavior.
- **Chain of Responsibility:** Each link may handle a request; Command records a single request for later execution.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
