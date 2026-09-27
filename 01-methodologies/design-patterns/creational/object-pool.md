# Object Pool

> **Category:** Creational
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Reuse a fixed set (`pool`) of already-created objects instead of allocating new ones, amortizing expensive initialization cost across many uses.

## Problem
Some objects are costly to create — database connections, sockets, network clients, thread wrappers. Creating a new one per use spends time on setup and, under load, can exhaust system resources. Objects are also typically needed one at a time: each use finishes, then the object sits idle while money and memory were spent keeping an instance alive.

## Solution
A pool holds a finite, pre-created collection of objects. Clients `acquire()` an available object, use it, and return it with `release()`. If no object is free, the pool either creates one (up to a limit) or the caller waits/blocks. Objects are never discarded while reused; initialization cost is paid only on creation, so repeated use of the same pooled object is cheap.

## Structure / Participants
- **Pool:** container managing the set of reusable objects (acquire/release and capacity policy).
- **Reusable Object:** the expensive-to-create resource being recycled.
- **Client:** acquires, uses, and releases objects back to the pool.

## Applicability
- Use when object creation/initialization is expensive and objects are used frequently but briefly.
- Use for limited resources such as database connections, sockets, and network clients.
- Use to bound resource consumption under high concurrency.
- Use when objects hold reusable state that can be reset between uses.

## Consequences

### Benefits
- Reduces the cost of repeated object construction/initialization.
- Bounds the number of live objects, controlling resource usage.
- Improves latency under load by avoiding frequent allocation.
- Avoids repeated expensive setup (network, DB handshake).

### Drawbacks
- Caller must remember to `release()` objects or the pool leaks (deadlock/starve).
- Adds pool-management complexity (capacity, waiting, reset logic).
- Pooled objects must be reset to a clean state before reuse.
- Can mask the true cost of resource exhaustion if mis-sized.

## Example (code)
```python
from queue import Queue
import threading
import time

class Connection:
    def __init__(self, name: int):
        self.name = name
        time.sleep(0.1)          # expensive setup (simulated)

    def query(self, sql: str) -> str:
        return f"conn{self.name}: {sql}"

class ConnectionPool:
    def __init__(self, size: int):
        self._free = Queue(maxsize=size)
        for i in range(size):
            self._free.put(Connection(i))

    def acquire(self) -> Connection:
        conn = self._free.get()      # blocks if all are busy
        return conn

    def release(self, conn: Connection) -> None:
        self._free.put(conn)         # give it back for reuse

# Usage
pool = ConnectionPool(size=2)
c1 = pool.acquire()
print(c1.query("SELECT 1"))          # conn0: SELECT 1
pool.release(c1)                     # returned to the pool
c2 = pool.acquire()
print(c2.query("SELECT 2"))          # same Connection reused: conn0: SELECT 2
```

## Related Patterns
- **Singleton** ensures a single shared instance; Object Pool manages a fixed set when one is not enough.
- **Factory Method** often supplies objects to an Object Pool on first creation.
- **Prototype** pre-builds and clones pool members to avoid expensive allocation.
- **Flyweight** also shares objects, but focuses on sharing identical intrinsic state rather than temporal reuse.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b