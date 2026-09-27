# Iterator

> **Category:** Behavioral
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Provide a way to access elements of a collection sequentially without exposing the collection's underlying structure.

## Problem
Clients that want to traverse a collection usually must know its internal representation (arrays, linked lists, trees), coupling clients to the data structure and making iteration logic impossible to reuse across different containers.

## Solution
Introduce an iterator object that encapsulates traversal. The collection exposes a way to obtain an iterator; the client steps through elements via uniform `has_next`/`next` operations without knowing the container's layout. Because the collection can yield different iterators, the same element can be traversed with different traversal rules.

## Structure / Participants
- **Iterator (interface):** Declares `has_next` and `next`.
- **ConcreteIterator:** Implements traversal for a specific collection.
- **Aggregate (Iterable):** Declares a factory for creating an iterator.
- **ConcreteAggregate:** The collection that returns iterators for its elements.
- **Client:** Iterates elements through the iterator interface.

## Applicability
- Use when a collection should provide traversal without exposing its internals.
- Use when multiple traversal algorithms or views over one collection are needed.
- Use to provide a uniform interface for iterating over various data structures.
- Use when the collection structure may change without affecting traversal code.

## Consequences
### Benefits
- Decouples client traversal from the collection's storage details.
- Supports concurrent or multiple traversals over the same collection.
- Uniform iteration interface across heterogeneous collections.
- Follows the Single Responsibility Principle: traversal is separate from storage.

### Drawbacks
- Adds an extra object per traversal.
- Some iterators are invalidated when the underlying collection changes.
- Simplistic iterators may be slower than direct indexing.

## Example (code)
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

## Related Patterns
- **Composite:** Iterators can be used to traverse tree-shaped composite structures.
- **Factory Method:** The iterator often comes from a factory on the aggregate.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b