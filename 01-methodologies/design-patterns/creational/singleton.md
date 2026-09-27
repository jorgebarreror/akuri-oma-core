---
file: singleton.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: SINGLETON
summary: Ensure that a class has exactly one instance and provide a single global point of access to that instance.
category: Creational
---

# Singleton

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Ensure that a class has exactly one instance and provide a single global point of access to that instance.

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

WRITE INFO: Certain resources should exist only once across the whole application — a database connection pool, a configuration object, a logger, an in-memory cache. If every caller instantiates its own copy, the system wastes memory, opens redundant connections, or lets different parts of the code see different configuration values, producing inconsistent behavior.

### SECTION 02-SOLUTION

WRITE INFO: The class keeps a private reference to its one instance. The constructor is controlled so it cannot be called freely; instead, a static access method returns the existing instance and creates it on the first call only. Every subsequent request gets the exact same object, so state and resources are shared consistently across the codebase.

### SECTION 03-STRUCTURE

WRITE INFO: - **Singleton:** the class responsible for holding the single instance.
- **`get_instance()`:** static/class method that lazily creates the instance on first access and always returns the same object thereafter.
- **`__init__`:** private/guarded constructor that prevents direct instantiation from callers.
- **Client:** any code that calls the access method instead of the constructor.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when exactly one instance of a class must be shared across the whole system.
- Use for shared infrastructure such as database connections, configuration, logging, or thread pools.
- Use when you need a single, globally accessible control point.
- Use to avoid repeated expensive construction of the same resource.

### SECTION 05-EXAMPLE

WRITE INFO: example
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

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Guarantees a single instance app-wide.
- Provides controlled, lazy initialization on first use.
- Gives a single well-known access point.

### Drawbacks
- Acts as a global state, which complicates testing and unit isolation.
- Violates the Single Responsibility Principle (manages both instance existence and business logic).
- Ties callers to a specific class, hurting flexibility if more than one instance is later needed.
- Not thread-safe by default without extra synchronization.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - **Factory Method** and **Abstract Factory** can be used to produce a Singleton-backed object that an application otherwise creates directly.
- **Prototype** is an alternative when cloning a copy is cheaper than re-creating a single shared resource.
- **Object Pool** provides a fixed set of related instances where exactly one is often not enough.

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
