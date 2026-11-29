---
file: mvc.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: MVC
summary: Separate the data and business logic (Model) from the user interface (View) and from the input/flow handling (Controller) so that each concern can be develop...
category: Architecture
---

# Model-View-Controller

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Separate the data and business logic (Model) from the user interface (View) and from the input/flow handling (Controller) so that each concern can be developed and maintained independently.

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

WRITE INFO: User-interface code tends to mix display markup, data access, and event handling into a single tangled component. This makes the UI fragile, hard to test, and resistant to change because rendering, data, and interaction logic are inseparable.

### SECTION 02-SOLUTION

WRITE INFO: Split the application into three collaborative components. The Model holds data and business logic; the View renders the model for the user; the Controller receives input and updates the model and view accordingly. Controllers act as the coordinator of flow while models remain UI-agnostic.

### SECTION 03-STRUCTURE

WRITE INFO: - **Model** — data and domain/business logic; state holders that know nothing about the view.
- **View** — the user-facing presentation (templates, components) that renders model state.
- **Controller** — handles user input, interprets it, mutates the model, and selects/refreshes views.
- **Observer relationship** — the view subscribes to model changes so it refreshes when state changes (classic MVC).

### SECTION 04-APPLICABILITY

WRITE INFO: - Use when building interactive applications with distinct input handling and presentation.
- Use when you want the same data and logic to render through multiple views.
- Use when you want to unit-test business logic without a UI.
- Use widely in web frameworks (e.g., Django, Rails, Spring MVC) and desktop UIs (e.g., Swing, Cocoa).

### SECTION 05-EXAMPLE

WRITE INFO: example
```python
# Model: plain data + logic, no UI knowledge
class Task:
    def __init__(self, title: str, done: bool = False):
        self.title = title
        self.done = done
        self._observers = []

    def attach(self, observer):
        self._observers.append(observer)

    def toggle(self):
        self.done = not self.done
        for o in self._observers:
            o.refresh(self)

# Controller: turns input into model operations
class TaskController:
    def __init__(self, model: Task, view: "TaskView"):
        self.model = model
        self.view = view
        self.model.attach(view)

    def on_click(self):
        self.model.toggle()

# View: renders the model's state
class TaskView:
    def refresh(self, task: Task):
        print(f"[{'x' if task.done else ' '}] {task.title}")

task = Task("Write docs")
controller = TaskController(task, TaskView())
controller.on_click()   # -> "[x] Write docs"
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-CONSEQUENCES

WRITE INFO: ### Benefits
- Clear separation between data, presentation, and input flow.
- Models and controllers are testable without launching a UI.
- Multiple views can observe a single model, promoting reuse.
- Parallel work: designers on views, engineers on models and controllers.

### Drawbacks
- Controllers can accumulate complex flow logic and become "fat".
- Tight coupling between view and controller is common and can reduce reuse.
- Notifications/observer wiring add complexity for small applications.
- One model mapped to many views can drift and complicate state synchronization.

### SECTION 02-RELATED-PATTERNS

WRITE INFO: - Layered Architecture (MVC is a presentation-focused refinement of layering)
- Observer (the notification mechanism between model and view)
- Service Layer (business operations behind the controller)

### SECTION 03-SOURCES

WRITE INFO: - geeksforgeeks.org/system-design/design-patterns/
- medium.com/@kashafabdullah01/design-patterns-7731ee70024b
