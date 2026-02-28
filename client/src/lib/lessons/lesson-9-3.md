# Lesson 3: Repository and Service Layers - OOP Discipline in Data Access

## Learning Objectives

After completing this lesson, you will understand:

- Why repositories exist and when they help
- How to define an interface that protects your UI from EF Core
- How to implement a service layer that enforces rules
- How to keep async data access predictable
- How to test business rules without a UI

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

### The Goal (what this lesson owns)

Lesson 9-2 taught you how to store data and evolve the schema.
This lesson teaches you how to **prevent your app from turning into “DbContext everywhere”**.

Here, the focus is responsibility separation:

- **Repository**: data access and persistence (queries + save)
- **Service**: rules, workflows, and orchestration (what is allowed, what happens next)

The repository is *how to store*.  
The service is *how the business behaves*.

### Repository vs Service

- Repository: data operations
- Service: business rules + orchestration

Keep them separate so responsibilities stay clear.

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Define a Repository Interface

```csharp
public interface IProjectRepository
{
    Task<List<ProjectDto>> GetAllAsync();
    Task<ProjectDto?> GetByIdAsync(int id);
    Task<int> CreateAsync(ProjectEditModel model);
    Task UpdateAsync(ProjectEditModel model);
    Task DeleteAsync(int id);
}
```

### Step 2: Implement with EF Core

Use `AppDbContext` internally; return DTOs externally.

### Step 3: Add a Service Layer

`ProjectService` enforces rules:
- status transitions
- validation
- default values

UI calls the service, not the DbContext.

---

## Exercises (Do These Before Moving On)

1) Implement `UpdateStatusAsync(id, newStatus)` in the service and enforce allowed transitions.
2) Write a unit test for the status transition rules (even a simple one).
3) Refactor the UI to depend only on `IProjectRepository` or `ProjectService`, not DbContext.

---

## Key Takeaways

1. Interfaces protect your app from storage changes.
2. Repositories handle data; services handle rules.
3. DTO boundaries keep UI clean.
4. Async data access is predictable when the architecture is clear.

---

## Next Steps

Next, you'll add an API boundary so your Blazor UI can run separately from your backend—just like real products.
