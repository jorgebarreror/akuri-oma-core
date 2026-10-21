---
file: state.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: STATE
summary: Let an object change its behavior when its internal state changes, so the object appears to change class at runtime, handling each state as its own object.
category: Behavioral
---

# State

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Let an object change its behavior when its internal state changes, so the object appears to change class at runtime, handling each state as its own object.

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

WRITE INFO: not applicable

### SECTION 02-SOLUTION

WRITE INFO: Represent each state as a class and delegate state-dependent behavior to the current state object. The context holds a reference to its current state and forwards requests to it; as the state changes, the behavior changes. A traffic light is a classic example: the transition rules (green → yellow → red) and the action taken depend on the current light.

### SECTION 03-STRUCTURE

WRITE INFO: - **Context:** Holds a reference to the current state object and delegates behavior to it.
- **State (interface):** Declares the methods that vary by state.
- **ConcreteState:** Implements behavior specific to a state and defines transitions.
- **Client:** Creates the context and sets its initial state.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when an object's behavior depends on its state and changes at runtime.
- Use when many conditionals check a state variable before acting.
- Use to manage transitions governed by clear rules.
- Use when state-specific behavior is large and would otherwise bloat one class.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
class TrafficLight:
    def __init__(self):
        self.state = Red(self)

    def set_state(self, state):
        self.state = state

    def next(self):
        self.state.next()


class Red:
    def __init__(self, light):
        self.light = light

    def next(self):
        print("RED -> wait")
        self.light.set_state(Green(self.light))


class Green:
    def __init__(self, light):
        self.light = light

    def next(self):
        print("GREEN -> go")
        self.light.set_state(Yellow(self.light))


class Yellow:
    def __init__(self, light):
        self.light = light

    def next(self):
        print("YELLOW -> slow")
        self.light.set_state(Red(self.light))


light = TrafficLight()
for _ in range(3):
    light.next()
```
Output:
```
RED -> wait
GREEN -> go
YELLOW -> slow
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Localizes and isolates state-specific behavior.
- Removes complex conditionals on state variables.
- Makes state transitions explicit and easy to follow.
- New states can be added without touching existing behavior.

### Drawbacks
- Enlarges the class count for simple state machines.
- The context and states can become coupled through transition logic.
- Ill-designed transitions can produce complex, tangled state graphs.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Strategy:** Both delegate behavior; State switches on internal state, Strategy on explicit client choice.
- **Singleton:** Individual states are often single instances reused by the context.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
