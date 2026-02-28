# Lesson 1: Domain vs DTO vs UI Models - Keep Your Boundaries Clean

## Learning Objectives

After completing this lesson, you will understand:

- The difference between domain models and DTOs
- Why UI models exist and when to use them
- How to avoid leaking database concerns into your UI
- How to design contracts that remain stable as the system grows
- How boundaries protect maintainability (same principle as encapsulation)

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

### Why Boundaries Exist

In Phase 1 you learned encapsulation: protect data by controlling access.
Boundaries are the same idea at a system level.

### Three Common Model Types

1) **Domain model**: expresses business meaning (Project, Customer, Site)
2) **DTO**: expresses data transport shape (API contract)
3) **UI model**: expresses UI needs (validation, formatting, temporary state)

### Common Failure Mode

Using the EF Core entity directly in the UI.
It works at first, then becomes painful:
- navigation properties
- lazy loading surprises
- breaking changes ripple everywhere

### Good Rule

UI talks to services using DTOs.
Services map DTOs to domain/entities.

Keep the UI ignorant of the database.

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Define DTOs for Projects

```csharp
public record ProjectDto(int Id, string ProjectName, string Status, int EstimatedHours, decimal Budget);
```

Keep DTOs small and stable.

### Step 2: Create a UI Model for Editing

```csharp
public class ProjectEditModel
{
    public int Id { get; set; }
    [Required] public string ProjectName { get; set; } = "";
    [Required] public string Status { get; set; } = "New";
    [Range(1, 100000)] public int EstimatedHours { get; set; }
    [Range(0, 100000000)] public decimal Budget { get; set; }
}
```

This model exists for UI validation and forms.

### Step 3: Map Between Models in Your Service

The service becomes the boundary.
UI stays clean.
Database stays isolated.

---

## Exercises (Do These Before Moving On)

1) Create DTOs for a 'ProjectSummary' list view and a 'ProjectDetails' view (different shapes).
2) Add a UI-only property to ProjectEditModel (e.g., `IsDirty`) and explain why it should not be in the domain model.
3) Write a short explanation of what breaks when you bind EF entities directly to UI.

---

## Key Takeaways

1. Domain models represent meaning; DTOs represent transport; UI models represent user interaction.
2. Boundaries are encapsulation at the system level.
3. DTOs protect your UI from database changes.
4. Services are a good place to map and enforce rules.

---

## Next Steps

Next, you'll set up EF Core with migrations and connect the Project Manager to a real database.
