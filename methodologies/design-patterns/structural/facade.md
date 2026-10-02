---
file: facade.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: FACADE
summary: Provide a unified, simple interface to a set of interfaces in a complex subsystem, hiding its internal complexity.
category: Structural
---

# Facade

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Provide a unified, simple interface to a set of interfaces in a complex subsystem, hiding its internal complexity.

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

WRITE INFO: A subsystem is composed of many interdependent classes with intricate, low-level operations. Clients that interact with all of them directly become coupled to internal details and write repetitive, error-prone setup and orchestration code.

### SECTION 02-SOLUTION

WRITE INFO: Create a Facade class that exposes a few high-level, meaningful operations and internally coordinates the subsystem's classes. Clients call only the Facade, which simplifies usage and decouples them from the subsystem internals.

### SECTION 03-STRUCTURE

WRITE INFO: - **Facade** — provides a simple interface and orchestrates subsystem objects.
- **Subsystem classes** — low-level classes that implement the real functionality.
- **Client** — uses only the Facade, never the subsystem classes directly.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use this when you need a simple interface to a complex subsystem or library.
- Use this to layer a system: a facade as a single entry point for each subsystem.
- Use this to decouple clients from many interdependent classes.
- Use this when you want an entry point that reduces the learning curve of a large framework.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
class CPU:
    def run(self) -> None: print("CPU: running")

class Memory:
    def load(self) -> None: print("Memory: loading")

class Drive:
    def read(self) -> None: print("Drive: reading")

# Facade hides the boot sequence's orchestration.
class Computer:
    def __init__(self):
        self.cpu, self.mem, self.drive = CPU(), Memory(), Drive()

    def boot(self) -> None:
        print("Booting...")
        self.drive.read()
        self.mem.load()
        self.cpu.run()

# The client only knows the simple Facade.
Computer().boot()
# Booting... / Drive: reading / Memory: loading / CPU: running
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Simplifies client code and hides subsystem complexity.
- Decouples clients from subsystem internals, easing maintenance and testing.
- Provides a single, well-known entry point to a subsystem.

### Drawbacks
- Can become a "god object" that knows too much about the subsystem.
- May conceal subsystem capabilities behind a limited interface.
- Does not prevent clients from still calling subsystem classes directly if they want.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Adapter** — wraps a class to fix an interface; the Facade wraps a whole subsystem.
- **Mediator** — also decouples components, but mediates interactions instead of providing a simple entry point.
- **Singleton** — a Facade is often implemented as a Singleton.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
