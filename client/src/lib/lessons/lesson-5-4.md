# Lesson 4: Data Flow and State - From Domain Objects to Web Reality

## Learning Objectives

After completing this lesson, you will understand:

- The difference between **domain models**, **DTOs**, and **view models**
- Where state can live in a web application (URL, memory, browser storage, database)
- Why “keeping everything in memory” works in WinForms but breaks on the web
- A practical data flow model for the Engineering Project Manager in Phase 2
- The high-level role of authentication and authorization (without implementing it yet)
- The mindset that makes the transition from Phase 1 to Phase 2 smooth

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

This lesson introduces a web concept you must understand before Blazor makes sense.

### Why it matters

Because Blazor is still the web. If you don't understand HTTP, client/server, and rendering models, you'll be debugging blind.

### When to use it (and when not to)

Use this knowledge every time you design routes, APIs, auth, and data flow.

### Where you will see it in real systems

Every web-based engineering tool: web HMIs, dashboards, portals, reporting sites.

### How it works (mental model)

The web is request/response with state management layered on top. Blazor adds rendering models (SSR, Interactive Server, WASM) that change where code runs and how updates flow.

### Domain Models vs DTOs vs View Models

In Phase 1, you used domain objects directly in your WinForms application:

```csharp
public class Project
{
    public int Id { get; }
    public string Name { get; }
    public string Status { get; private set; }
}
```

In a desktop app, you can pass domain objects around freely.
Everything is in one process.

On the web, you often cross a boundary between client and server.
Crossing boundaries changes the rules.

#### Domain Model (Business Meaning)

A domain model is the “real meaning” of the system:

- Project
- Employee
- Assignment
- LoggedHours

Domain models enforce rules and invariants.

They represent the business, not the transport.

#### DTO (Data Transfer Object)

A DTO exists to move data across a boundary:

- from server to client (and back)
- from API to UI
- between services

DTOs are usually:
- simple
- serializable
- focused on transport shape

Example DTO:

```csharp
public class ProjectDto
{
    public int Id { get; set; }
    public string? Name { get; set; }
    public string? Status { get; set; }
    public decimal BudgetHours { get; set; }
}
```

Notice the differences:
- setters exist
- nullable fields exist (because data can be incomplete)
- fewer rules inside the DTO

DTOs are not “bad design”.
They are a boundary tool.

#### View Model (UI Meaning)

A view model exists to make UI easier:

- computed strings (e.g., “120h budget / 75h used”)
- formatting
- UI-only flags (isSelected, isExpanded)

In Blazor, you sometimes use view models, sometimes you compute in components.
The key is not the name; it’s the purpose.

### Where State Lives in a Web Application

You must decide where each piece of state belongs.

**1) URL**
- great for shareable filters
- survives refresh
- example: `/projects?status=InProgress&site=Astoria`

**2) In-memory (Client)**
- fast and simple
- lost on refresh
- good for temporary UI state

**3) Browser storage (LocalStorage / SessionStorage)**
- survives refresh
- local to the user
- good for preferences and cached selections

**4) Server memory**
- useful in Interactive Server mode (per circuit)
- can be lost if server restarts
- not a permanent source of truth

**5) Database**
- durable
- the true source of truth for business data

Automation analogy:

- URL = operator’s bookmark / recipe selection
- client memory = current HMI screen state
- browser storage = local HMI settings
- server memory = SCADA runtime cache
- database = historian / master records

### The “Refresh Reality” (The Web Will Reset You)

If you build a feature and it only works until refresh, it is not complete.

Refresh is part of the web.
Users refresh. Browsers crash. Connections drop.

So:

- UI state can reset (fine)
- data state must restore (required)

---

## Part 2: Applying This to Our System (Practice - 40%)

### Step 1: Define the Data Flow for “Create Project”

Here is the correct mental sequence:

1. UI collects input (Create form)
2. UI sends DTO to server (request)
3. Server validates business rules
4. Server stores in database (Module 9)
5. Server returns created DTO
6. UI updates list/grid

Even if you start with an in-memory service, design the flow as if it will become persistent.

### Step 2: Decide What State is Shareable

For the Project Manager dashboard, good URL state candidates are:

- status filter
- site filter
- search query (optional)

Bad URL state candidates are:

- “current row highlighted”
- “modal dialog open”
- “is the dropdown expanded”

### Step 3: Decide What Needs Storage

Good browser storage candidates:

- preferred site
- last used filters
- theme
- grid page size

Good database candidates:

- projects
- employees
- assignments
- logged hours

### Step 4: Auth: The Boundary You Must Plan For

You don’t implement auth yet (Module 10), but you should plan for it.

Ask:
- Who is allowed to edit projects?
- Who can delete?
- Is there an “admin” role?

In automation, this is standard:
- operator vs engineer vs admin
- audit trails
- restricted actions

We will implement a minimal but real approach in Module 10.

---

## Key Takeaways

1. Domain models represent business meaning; DTOs move data across boundaries
2. Web state must be designed intentionally (URL, memory, storage, database)
3. Refresh is not an edge case — it’s normal web behavior
4. Design your Phase 2 Project Manager with a clear data flow from UI → server → storage

---

## Next Steps

Now that you understand the web foundation, we can start writing Blazor code.

In Module 6, you will begin implementing the web version of the Engineering Project Manager using SSR first, then evolving toward interactivity.
