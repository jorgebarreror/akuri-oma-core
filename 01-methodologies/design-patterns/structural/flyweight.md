# Flyweight

> **Category:** Structural
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Use sharing to efficiently support large numbers of fine-grained objects when memory is a concern.

## Problem
Applications such as text editors, word processors, or games create enormous numbers of similar objects (every character, every particle, every tree in a forest). Storing a full copy of each object consumes excessive memory, even though many objects share identical state.

## Solution
Split each object's state into intrinsic state (shared, common to many objects) and extrinsic state (unique, stored externally). A Flyweight holds only the intrinsic state and is created once, then shared. A Factory caches and returns existing flyweights instead of constructing duplicates. Extrinsic state is passed in per call.

## Structure / Participants
- **Flyweight** — interface for operations that optionally take extrinsic state.
- **ConcreteFlyweight** — stores shared intrinsic state and implements the interface.
- **FlyweightFactory** — creates and manages flyweights, returning existing ones where possible.
- **Client** — stores/computes extrinsic state and operates on shared flyweights.

## Applicability
- Use this when an application creates huge numbers of objects that share significant state.
- Use this when memory is a concern and object state can be divided into intrinsic and extrinsic parts.
- Use this when object identity does not matter — shared instances are acceptable.
- Use this when the cost of computing/rederiving state is acceptable versus storing it.

## Consequences
### Benefits
- Drastically reduces memory usage by sharing common (intrinsic) state.
- Fewer objects mean less allocation and garbage-collection pressure.
- Centralizes shared state in a factory.

### Drawbacks
- Splitting intrinsic/extrinsic state complicates the design.
- The factory must correctly deduplicate by key to get the savings.
- Objects that were conceptually distinct are now shared, so identity semantics change.

## Example (code)
```python
class Character:
    # Intrinsic: shared glyph; Extrinsic: positional data passed per use.
    def __init__(self, glyph: str):
        self.glyph = glyph

class GlyphFactory:
    _pool: dict[str, Character] = {}
    def get(self, glyph: str) -> Character:
        # Return the shared instance when it already exists.
        return self._pool.setdefault(glyph, Character(glyph))

f = GlyphFactory()
positions = [(0, 5, f.get("a")), (1, 3, f.get("a")),
             (2, 9, f.get("b")), (3, 7, f.get("a"))]
# Only 2 Character instances are allocated for 4 occurrences.
print(len(GlyphFactory._pool))                       # 2
print(sum(1 for _, _, c in positions if c.glyph=="a"))  # 3
```

## Related Patterns
- **Composite** — flyweights are often used to share leaf nodes within a composite tree.
- **Proxy** — a proxy can defer or share the heavy object behind a lightweight handle.
- **Bridge** — shared implementors can act as flyweights in a Bridge design.
- **Factory Method / Factory** — the factory pattern typically supplies the flyweight instance.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b