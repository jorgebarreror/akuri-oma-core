---
file: composite.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: COMPOSITE
summary: Compose objects into tree structures so that individual objects and groups of objects can be treated uniformly.
category: Structural
---

# Composite

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Compose objects into tree structures so that individual objects and groups of objects can be treated uniformly.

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

WRITE INFO: Data is naturally hierarchical (files and folders, graphics and groups, UI widgets and panels), but code that handles a leaf and code that handles a container differ. Clients end up writing branching logic ("if it's a leaf, do X; if it's a folder, do Y"), which is brittle as the tree grows.

### SECTION 02-SOLUTION

WRITE INFO: Define a common Component interface implemented by both leaves and composites. A Composite holds child Components and delegates or aggregates operations across them, so a client can treat a single object and a whole tree identically via recursive composition.

### SECTION 03-STRUCTURE

WRITE INFO: - **Component** — declares the common interface for both leaves and composites.
- **Leaf** — a leaf object with no children, implementing Component behavior.
- **Composite** — stores child Components and implements Component operations by delegating to them.
- **Client** — manipulates objects through the Component interface uniformly.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use this when you have a tree or part-whole hierarchy you treat with a single interface.
- Use this when clients should ignore whether they hold a leaf or a composite.
- Use this for recursive structures such as filesystems, menus, or document outlines.
- Use this to simplify client code that otherwise requires type checks.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
class Component:
    def size(self) -> int: raise NotImplementedError

# Leaf: a file with a concrete size.
class File(Component):
    def __init__(self, name: str, size: int):
        self.name, self.size_bytes = name, size
    def size(self) -> int:
        return self.size_bytes

# Composite: a folder aggregating children (files or folders).
class Folder(Component):
    def __init__(self, name: str):
        self.name, self.children = name, []
    def add(self, c: Component) -> None:
        self.children.append(c)
    def size(self) -> int:
        return sum(c.size() for c in self.children)

root = Folder("root")
root.add(File("a.txt", 100))
sub = Folder("docs")
sub.add(File("b.txt", 50))
sub.add(File("c.txt", 25))
root.add(sub)
# Leaves and folders handled uniformly:
print(root.size())  # 175
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Lets clients treat leaves and composites uniformly, simplifying code.
- Makes adding new leaf or composite types easy.
- Naturally supports recursive and tree-shaped structures.

### Drawbacks
- Can over-generalize: leaves and composites may have different real capabilities.
- Makes type safety looser — clients cannot always rely on strict types.
- Traversing a very deep tree can be expensive.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Decorator** — structurally similar (both wrap objects); decorate instead of aggregate.
- **Iterator** — often used to traverse a composite tree.
- **Flyweight** — can share leaf instances to reduce memory in large trees.
- **Visitor** — separates operations that operate over the composite structure.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
