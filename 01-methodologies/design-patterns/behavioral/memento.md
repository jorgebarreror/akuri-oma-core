# Memento

> **Category:** Behavioral
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Capture and externalize an object's internal state without breaking encapsulation so the object can be restored to that state later (undo/redo).

## Problem
Implementing undo/redo by directly saving an object's internal fields requires exposing those fields publicly, violating encapsulation and coupling the undo mechanism to the object's internals.

## Solution
Separate state capture into a `Memento` object that stores a snapshot of the originator. The originator creates mementos from its own state and restores from them, while a caretaker stores and retrieves mementos without inspecting their contents.

## Structure / Participants
- **Originator:** The object whose state is captured; creates and restores mementos.
- **Memento:** An opaque snapshot of the originator's state.
- **Caretaker:** Stores and returns mementos without opening them.
- **Client:** Drives the undo/redo using the caretaker.

## Applicability
- Use when a snapshot of an object's state must be saved so it can be restored.
- Use for implementing undo/redo, checkpoints, or rollback.
- Use when direct access to an object's internals would break encapsulation.
- Use when state history must be kept without coupling the client to its internals.

## Consequences
### Benefits
- Preserves encapsulation — state stays inside the originator.
- Simplifies the originator by offloading state bookkeeping to the caretaker.
- Enables clean undo/redo and restoring snapshots.
- Keeps caretaker-independent of the object's internals.

### Drawbacks
- Mementos can consume significant memory if the state is large or snapshots are frequent.
- Caretakers should not read memento contents, which can be tempting.
- Managing many snapshots adds lifecycle complexity.

## Example (code)
```python
class Editor:
    def __init__(self, content=""):
        self.content = content

    def write(self, text):
        self.content += text

    def save(self):
        return Memento(self.content)

    def restore(self, memento):
        self.content = memento.state


class Memento:
    def __init__(self, state):
        self.state = state


class History:
    def __init__(self):
        self.snapshots = []

    def push(self, memento):
        self.snapshots.append(memento)

    def undo(self):
        return self.snapshots.pop() if self.snapshots else None


editor = Editor()
history = History()
history.push(editor.save())

editor.write("Hello, ")
history.push(editor.save())

editor.write("world!")
print(editor.content)

editor.restore(history.undo())
print(editor.content)

editor.restore(history.undo())
print(editor.content)
```
Output:
```
Hello, world!
Hello, 

```

## Related Patterns
- **Command:** Commands can store mementos to support undo.
- **Prototype:** Can serve as an alternative way to snapshot state via copying.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b