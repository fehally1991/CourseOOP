# Lesson 1: Componentize the Dashboard - UI as Architecture

## Learning Objectives

After completing this lesson, you will understand:

- How to translate WinForms UI patterns into Blazor component architecture
- How to spot duplication in markup and extract reusable components
- How to define component responsibilities using SRP (Single Responsibility Principle)
- How to design component APIs with parameters that stay stable over time
- How to build the first reusable building blocks of your web UI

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

### Why Components Matter (and why this is OOP, not HTML)

In Phase 1, you learned that **objects model the real world** and **encapsulation protects your data**. In Blazor, components do the same thing for UI:

- A component has **state** (what it needs to render)
- A component has a **public API** (parameters)
- A component has **behavior** (events)

If you don't componentize, your UI becomes a long page of mixed responsibilities. It is the UI version of a 2,000-line `Main()` method.

### The Automation Engineer Analogy

Think of a substation HMI:

- You don't build one massive screen with every widget hardcoded.
- You build **reusable faceplates**: breaker, relay, meter, alarm banner.

A Blazor component is a faceplate.

### SRP Applied to UI

A good component answers one question:

- **ProjectCard**: "How do I display a project summary?"
- **StatusBadge**: "How do I render status consistently?"
- **FiltersPanel**: "How does the user filter projects?"

A bad component answers five questions at once.

### Component Boundaries (what stays inside)

Keep inside the component:
- markup
- local UI logic
- small formatting helpers

Keep outside the component:
- data access
- business rules
- app-level state (unless it's a shared AppState service)

This keeps your UI testable and your domain clean.

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Create a `StatusBadge` Component

Create a small component that renders the project status with consistent styling.

```razor
@* StatusBadge.razor *@
<span class="status-badge status-@Normalized">@Status</span>

@code {
    [Parameter] public string Status { get; set; } = "New";

    private string Normalized => (Status ?? "New")
        .Trim()
        .ToLowerInvariant()
        .Replace(" ", "-");
}
```

This is the UI equivalent of creating an enum + helper in Phase 1: one place, consistent usage.

### Step 2: Extract a `ProjectCard` Component

```razor
@* ProjectCard.razor *@
<div class="project-card" @onclick="OnClick">
    <h3>@Project.ProjectName</h3>
    <StatusBadge Status="Project.Status" />
    <div class="meta">
        <span>Hours: @Project.EstimatedHours</span>
        <span>Budget: @Project.Budget</span>
    </div>
</div>

@code {
    [Parameter, EditorRequired] public Project Project { get; set; } = default!;
    [Parameter] public EventCallback<int> ProjectSelected { get; set; }

    private Task OnClick() => ProjectSelected.InvokeAsync(Project.Id);
}
```

Notice the API:
- input: a `Project`
- output: a selection event

This stays stable even if the UI design changes.

### Step 3: Use Components in the Dashboard Page

Replace duplicated markup with your new components:

```razor
@foreach (var p in Projects)
{
    <ProjectCard Project="p" ProjectSelected="OnProjectSelected" />
}

@code {
    private void OnProjectSelected(int id)
    {
        // Navigate to details
        Nav.NavigateTo($"/projects/{id}");
    }
}
```

At this point you are building UI like an engineer, not like a template copier.

---

## Exercises (Do These Before Moving On)

1) Identify 2 duplicated UI blocks in your Dashboard page and extract them into components.
2) Add an optional `Subtitle` parameter to `ProjectCard` and render it only when not null/empty.
3) Make `StatusBadge` handle unknown statuses gracefully (default style + text).

---

## Key Takeaways

1. A Blazor component is an object: it has state, an API, and behavior.
2. Use SRP to decide component boundaries.
3. Design stable component APIs: parameters in, events out.
4. Extract duplication early; your future self will thank you.

---

## Next Steps

Next, you'll learn how to communicate between components using **Parameters** and **EventCallback** in a clean, predictable way.
