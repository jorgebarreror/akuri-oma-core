---
file: prototype.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: PROTOTYPE
summary: Create new objects by copying (cloning) an existing prototype instance rather than by calling a constructor, letting clients avoid the cost and coupling of o...
category: Creational
---

# Prototype

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Create new objects by copying (cloning) an existing prototype instance rather than by calling a constructor, letting clients avoid the cost and coupling of original construction.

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

WRITE INFO: Creating a new object can be expensive or awkward: it may require a costly computation, a network/database call, heavy setup, or access to private internals. Cloning an existing, correctly configured object preserves the already-initialized state and produces a near-identical copy without re-running that expensive construction.

### SECTION 02-SOLUTION

WRITE INFO: The pattern designates one or more existing objects as prototypes and introduces a `clone()` method that returns an exact copy of the current state. Clients obtain new instances by asking an existing prototype to clone itself, rather than by going through a constructor or factory. The clone is a new independent object, so modifications to it don't affect the original.

### SECTION 03-STRUCTURE

WRITE INFO: - **Prototype (interface/base):** declares a `clone()` method.
- **Concrete Prototype:** each object that can clone itself, copying its internal state.
- **Client:** requests new objects by cloning an existing prototype instance.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when creating new objects from scratch is expensive (heavy setup, I/O, complex state).
- Use when you want to copy an existing object's current state rather than rebuild it.
- Use to reduce coupling to concrete classes by cloning an abstract prototype.
- Use when similar objects differ only slightly and can be cloned then tweaked.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
import copy

class Document:
    def __init__(self, title: str, body: str):
        self.title = title
        self.body = body
        self.tags = []           # mutable nested state

    def clone(self, **overrides) -> "Document":
        dup = copy.deepcopy(self)   # deep copy so nested state is independent
        dup.__dict__.update(overrides)
        return dup

# Usage
template = Document("Quarterly Report", "Default content")
template.tags.append("finance")

report = template.clone(title="Q3 2026", body="Sales grew 12%")
report.tags.append("draft")           # only affects the copy

print(report.title)     # Q3 2026
print(report.tags)      # ['finance', 'draft']  (original untouched)
print(template.tags)    # ['finance']
print(template is report)  # False — an independent clone
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Avoids the cost of full construction for repeated objects.
- Preserves the prototype's already-initialized state in the copy.
- Hides construction details from the client (no constructors/factories needed).
- Copies objects without coupling to their concrete classes.

### Drawbacks
- Cloning must correctly copy all internal state, including nested objects (deep vs shallow copy pitfalls).
- The prototype may carry state you did not intend to copy.
- Cloning getters/hidden invariants can produce subtly inconsistent copies without care.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Factory Method** and **Abstract Factory** often internally clone prototypes to produce copies.
- **Builder** constructs new objects step by step, which is an alternative to cloning when configuration differs a lot.
- **Singleton** is the opposite concern — exactly one shared instance vs. producing many copies.
- **Object Pool** stores clones/prototypes for reuse to avoid allocation cost.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
