---
file: layered-architecture.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: LAYERED_ARCHITECTURE
summary: Organize a system into horizontal layers of responsibility so that each layer addresses a distinct concern, depends only on the layer beneath it, and can be ...
category: Architecture
---

# Layered Architecture

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Organize a system into horizontal layers of responsibility so that each layer addresses a distinct concern, depends only on the layer beneath it, and can be developed, tested, and changed largely in isolation.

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

WRITE INFO: Without structure, application logic, data access, and user-interface concerns become interwoven. This coupling makes the codebase hard to reason about, difficult to test, and risky to modify because a change in one concern can ripple unpredictably through many others.

### SECTION 02-SOLUTION

WRITE INFO: Decompose the application into named layers — typically presentation, application (service), domain, and infrastructure. Each layer exposes a well-defined interface to the layer above and may only call downward; higher layers depend on abstractions rather than concrete implementations, keeping the dependency flow one-directional.

### SECTION 03-STRUCTURE

WRITE INFO: - **Presentation layer** — user interface and request entry points (REST controllers, CLI, web views) that translate user actions into application calls.
- **Application / Service layer** — orchestrates use cases, transactions, and business workflows without housing business rules.
- **Domain layer** — the core business model: entities, value objects, domain logic, and invariants.
- **Infrastructure layer** — technical capabilities: databases, external APIs, messaging, and persistence implementations.
- **Dependency rule** — the binding constraint that dependencies point inward, from presentation toward domain and infrastructure.

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when you want separation of concerns across a whole application or a bounded module.
- Use when you need distinct areas (UI, business rules, persistence) that different teams or specialists can own.
- Use when you want to substitute technical implementations (swap a database, change an HTTP framework) without touching business logic.
- Use when testability improves by mocking lower-layer dependencies behind interfaces.

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
# presentation layer
class UserController:
    def __init__(self, service: "UserService"):
        self._service = service

    def get_user(self, user_id: int) -> dict:
        user = self._service.get_user(user_id)
        return {"id": user.id, "name": user.name}

# application layer
class UserService:
    def __init__(self, repo: "UserRepository"):
        self._repo = repo

    def get_user(self, user_id: int) -> "User":
        return self._repo.find_by_id(user_id)

# domain layer
class User:
    def __init__(self, id: int, name: str):
        self.id = id
        self.name = name

# infrastructure layer
class PostgresUserRepository(UserRepository):
    def find_by_id(self, user_id: int) -> User:
        # SQL against Postgres
        ...
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Clear separation of concerns; each layer has a single, discoverable job.
- Lower coupling and higher cohesion; changes are contained within a layer.
- Good basis for testability — boundaries are natural seam points for mocks and fakes.
- Parallel development among teams that own different layers.

### Drawbacks
- Can add indirection and boilerplate (DTOs, mapping, forwarding methods) when layers are strict.
- Risk of a "leaky" or "big ball of mud" architecture if layering discipline is not enforced.
- Business logic can sink into an anemic data layer if responsibilities are not well defined.
- Simple applications may not justify the added ceremony.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - Dependency Injection (plugs infrastructure implementations into higher layers)
- Repository (shields the domain layer from persistence details)
- Service Layer (defines the set of application operations)
- MVC (a special case focused on presentation layering)

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
