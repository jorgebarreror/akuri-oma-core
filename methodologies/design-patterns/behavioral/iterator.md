---
file: iterator.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: ITERATOR
summary: Provide a way to access elements of a collection sequentially without exposing the collection's underlying structure.
category: Behavioral
---

# Iterator

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Provide a way to access elements of a collection sequentially without exposing the collection's underlying structure.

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

WRITE INFO: Clients that want to traverse a collection usually must know its internal representation (arrays, linked lists, trees), coupling clients to the data structure and making iteration logic impossible to reuse across different containers.

### SECTION 02-SOLUTION

WRITE INFO: Introduce an iterator object that encapsulates traversal. The collection exposes a way to obtain an iterator; the client steps through elements via uniform `has_next`/`next` operations without knowing the container's layout. Because the collection can yield different iterators, the same element can be traversed with different traversal rules.

### SECTION 03-STRUCTURE

WRITE INFO: - **Iterator (interface):** Declares `has_next` and `next`.
- **ConcreteIterator:** Implements traversal for a specific collection.
- **Aggregate (Iterable):** Declares a factory for creating an iterator.
- **ConcreteAggregate:** The collection that returns iterators for its elements.
- **Client:** Iterates elements through the iterator interface.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when a collection should provide traversal without exposing its internals.
- Use when multiple traversal algorithms or views over one collection are needed.
- Use to provide a uniform interface for iterating over various data structures.
- Use when the collection structure may change without affecting traversal code.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def iterator(self):
        return PlaylistIterator(self)


class PlaylistIterator:
    def __init__(self, playlist):
        self._index = 0
        self._songs = playlist.songs

    def has_next(self):
        return self._index < len(self._songs)

    def next(self):
        song = self._songs[self._index]
        self._index += 1
        return song


playlist = Playlist(["Clocks", "Viva la Vida", "Fix You"])
it = playlist.iterator()
while it.has_next():
    print(it.next())
```
Output:
```
Clocks
Viva la Vida
Fix You
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Decouples client traversal from the collection's storage details.
- Supports concurrent or multiple traversals over the same collection.
- Uniform iteration interface across heterogeneous collections.
- Follows the Single Responsibility Principle: traversal is separate from storage.

### Drawbacks
- Adds an extra object per traversal.
- Some iterators are invalidated when the underlying collection changes.
- Simplistic iterators may be slower than direct indexing.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Composite:** Iterators can be used to traverse tree-shaped composite structures.
- **Factory Method:** The iterator often comes from a factory on the aggregate.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
