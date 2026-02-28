# Lesson 4: API Boundary - Blazor UI Consuming a WebAPI

## Learning Objectives

After completing this lesson, you will understand:

- Why separating UI and backend matters for real deployments
- How HTTP APIs become the contract between systems
- How to design endpoints for the Project Manager
- How to consume APIs from Blazor using HttpClient
- How to think about versioning and stability in contracts

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

This lesson introduces a Blazor/Web system concept that you will apply directly to the Engineering Project Manager.

### Why it matters

Because web apps demand clear boundaries between UI, state, services, and data access—otherwise the system becomes fragile.

### When to use it (and when not to)

Use these patterns whenever the app grows beyond a few pages and a few components.

### Where you will see it in real systems

Production tools: dashboards, admin panels, reporting apps, customer portals.

### How it works (mental model)

Define a mental model first (what runs where, who owns state, how data flows), then implement with small, testable building blocks.

### Why Add an API Boundary (the real production reasons)

An API boundary is not only a “nice architecture”. It is what allows real deployment scenarios:

- **UI and backend deploy independently** (you can update the UI without redeploying the database/service)
- **multiple clients** can use the same backend (web UI, mobile, scripts, integrations)
- **security boundaries** are clearer (auth/roles enforced on the server)
- **integration** becomes normal (other systems consume your data)

In automation terms: an API is your **protocol**. A good protocol is stable, documented, and predictable.

### The API is Your Contract

Treat the API like a relay protocol:
- stable
- documented
- versioned carefully

### Minimal API Set for Projects

- GET `/api/projects`
- GET `/api/projects/{id}`
- POST `/api/projects`
- PUT `/api/projects/{id}`
- DELETE `/api/projects/{id}`

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Implement the API Endpoints

Use controllers or minimal APIs—choose one and keep it consistent.

### Step 2: Create an API Client Service

```csharp
public class ProjectsApiClient
{
    private readonly HttpClient _http;
    public ProjectsApiClient(HttpClient http) => _http = http;

    public Task<List<ProjectDto>?> GetAllAsync() =>
        _http.GetFromJsonAsync<List<ProjectDto>>("api/projects");
}
```

### Step 3: Inject and Use in Blazor

Replace direct repository calls with API calls.

Now your UI can become WASM later with minimal changes.

---

## Exercises (Do These Before Moving On)

1) Implement POST + PUT endpoints with validation and correct status codes (201/204).
2) Add a simple error handler in the client service and show a friendly UI message.
3) Explain why API contracts should be stable and how you'd version them.

---

## Key Takeaways

1. An API boundary makes your system deployable and integratable.
2. HTTP endpoints are contracts—treat them with discipline.
3. HttpClient services keep UI code clean.
4. This architecture prepares you for WASM and multi-client ecosystems.

---

## Next Steps

Next module: you'll make the system production-ready—deploy, logging, authentication, and performance.
