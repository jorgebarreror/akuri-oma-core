# Singleton

> **Category:** Creational
> **Source references:** geeksforgeeks.org/system-design/design-patterns/ and medium.com/@kashafabdullah01/design-patterns-7731ee70024b

## Intent
Ensure that a class has exactly one instance and provide a single global point of access to that instance.

## Problem
Certain resources should exist only once across the whole application — a database connection pool, a configuration object, a logger, an in-memory cache. If every caller instantiates its own copy, the system wastes memory, opens redundant connections, or lets different parts of the code see different configuration values, producing inconsistent behavior.

## Solution
The class keeps a private reference to its one instance. The constructor is controlled so it cannot be called freely; instead, a static access method returns the existing instance and creates it on the first call only. Every subsequent request gets the exact same object, so state and resources are shared consistently across the codebase.

## Structure / Participants
- **Singleton:** the class responsible for holding the single instance.
- **`get_instance()`:** static/class method that lazily creates the instance on first access and always returns the same object thereafter.
- **`__init__`:** private/guarded constructor that prevents direct instantiation from callers.
- **Client:** any code that calls the access method instead of the constructor.

## Applicability
- Use when exactly one instance of a class must be shared across the whole system.
- Use for shared infrastructure such as database connections, configuration, logging, or thread pools.
- Use when you need a single, globally accessible control point.
- Use to avoid repeated expensive construction of the same resource.

## Consequences

### Benefits
- Guarantees a single instance app-wide.
- Provides controlled, lazy initialization on first use.
- Gives a single well-known access point.

### Drawbacks
- Acts as a global state, which complicates testing and unit isolation.
- Violates the Single Responsibility Principle (manages both instance existence and business logic).
- Ties callers to a specific class, hurting flexibility if more than one instance is later needed.
- Not thread-safe by default without extra synchronization.

## Example (code)
```python
import threading

class Database:
    _instance = None
    _lock = threading.Lock()

    def __new__(cls, *args, **kwargs):
        if cls._instance is None:
            with cls._lock:
                if cls._instance is None:      # double-checked locking
                    cls._instance = super().__new__(cls)
        return cls._instance

    def __init__(self, url="sqlite://:memory:"):
        if not hasattr(self, "_inited"):
            self.url = url
            self._inited = True

    def query(self, sql: str) -> str:
        return f"result of {sql} on {self.url}"

# Usage
a = Database("postgres://db")
b = Database("mysql://other")   # same object; url not overwritten
print(a is b)                   # True
print(a.query("SELECT 1"))      # result of SELECT 1 on postgres://db
```

## Related Patterns
- **Factory Method** and **Abstract Factory** can be used to produce a Singleton-backed object that an application otherwise creates directly.
- **Prototype** is an alternative when cloning a copy is cheaper than re-creating a single shared resource.
- **Object Pool** provides a fixed set of related instances where exactly one is often not enough.

## Sources
- geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b