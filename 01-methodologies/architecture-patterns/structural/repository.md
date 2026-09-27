---
file: repository.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: REPOSITORY
summary: Isolate all data-access logic behind an interface so that the domain layer works with a collection-like abstraction rather than with a specific database or p...
category: Architecture
---

# Repository Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Isolate all data-access logic behind an interface so that the domain layer works with a collection-like abstraction rather than with a specific database or persistence technology.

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

WRITE INFO: Domain logic that directly talks to a database (SQL, ORM calls, third-party storage) becomes coupled to that concrete technology and its querying idioms. That makes the domain hard to test (no easy substitute), hard to change storage, and clutters business logic with persistence details.

### SECTION 02-SOLUTION

WRITE INFO: Define a repository interface with collection-style methods (find, add, remove, find_by_*) and provide implementations for specific persistence engines. The domain and application layers depend only on the interface; swapping a database requires a new implementation, not domain changes. Tests substitute an in-memory fake or mock.

### SECTION 03-STRUCTURE

WRITE INFO: - **Repository interface** — the contract the domain depends on, expressed in domain terms.
- **Concrete repository** — an implementation for a specific store (SQL, NoSQL, in-memory).
- **Domain/aggregate objects** — the data retrieved and retained by the repository.
- **Persistence context / data source** — the underlying storage the concrete repository wraps.
- **Client (service/application)** — consumes the repository abstraction.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when you want the domain layer to be ignorant of persistence technology.
- Use when you use the same domain across multiple storage backends or ORMs.
- Use when you need fast, isolated unit tests of business logic.
- Use when you want to defer or defer the database decision to a concrete implementation.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
from abc import ABC, abstractmethod

# Interface the domain/application depends on
class UserRepository(ABC):
    @abstractmethod
    def find_by_id(self, user_id: int) -> "User":
        ...

    @abstractmethod
    def add(self, user: "User) -> None:
        ...

# In-memory implementation used by tests (or as a simple default)
class InMemoryUserRepository(UserRepository):
    def __init__(self):
        self._store = {}

    def find_by_id(self, user_id):
        return self._store.get(user_id)

    def add(self, user):
        self._store[user.id] = user

# Production implementation for a real database
class PostgresUserRepository(UserRepository):
    def find_by_id(self, user_id):
        # e.g., row = db.execute("SELECT * FROM users WHERE id = %s", user_id)
        ...
    def add(self, user):
        ...
```
Services depend on `UserRepository` (the interface), so a swap from `InMemoryUserRepository` to `PostgresUserRepository` requires no change to business logic.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Decouples domain logic from persistence — storage is freely substitutable.
- Business logic stays clean of ORM/SQL concerns.
- High testability via in-memory fakes and mocks.
- Centralizes and unifies data-access logic and caching points.

### Drawbacks
- Extra abstraction layers and indirection for simple CRUD applications.
- Risk of a leaky abstraction when the interface cannot fully hide query capabilities.
- Can encourage an anemic domain model if over-applied.
- Complexity can grow with many specialized query methods.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - Dependency Injection (wires a concrete repository behind the interface)
- Layered Architecture (repository sits in the infrastructure layer)
- Service Layer (consumes repositories to fulfil use cases)
- CQRS (read/write data access may each have their own repositories)

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
