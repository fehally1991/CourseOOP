# Lesson 2: Component Lifecycle - Predictable Rendering

## Learning Objectives

After completing this lesson, you will understand:

- What triggers rendering and re-rendering in Blazor
- When OnInitialized/OnParametersSet runs and why it matters
- How to avoid re-fetching data accidentally
- How to debug lifecycle problems with a repeatable method
- How to build components that remain stable under changes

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

### Why Lifecycle Bugs Feel 'Weird'

In WinForms, you have clear events:
- Load
- Shown
- Click

In Blazor, rendering is reactive. Components may re-render many times.

### The Lifecycle You Must Know

- `OnInitialized` / `OnInitializedAsync`: first initialization
- `OnParametersSet` / Async: runs when parent provides parameters (can happen many times)
- `ShouldRender`: optional control
- `OnAfterRender`: after HTML is produced

### The Most Common Mistake

Fetching data in `OnParametersSet` without guarding.
Result: every parent update triggers another fetch.

### Debugging Method

1) Add logs in lifecycle methods
2) Reproduce the scenario
3) Observe call order

Stop guessing. Observe.

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Add Lifecycle Logging to a Component

```razor
@code {
    protected override void OnInitialized()
    {
        Console.WriteLine("[ProjectDetails] OnInitialized");
    }

    protected override void OnParametersSet()
    {
        Console.WriteLine("[ProjectDetails] OnParametersSet");
    }
}
```

Even `Console.WriteLine` teaches you a lot at this stage.

### Step 2: Guard Data Fetching

If you load by `id`, store the last loaded id:

```csharp
private int _loadedId;

protected override async Task OnParametersSetAsync()
{
    if (ProjectId == _loadedId)
        return;

    _loadedId = ProjectId;
    Project = await ProjectService.GetByIdAsync(ProjectId);
}
```

Now you control when network/database calls happen.

### Step 3: Use `ShouldRender` Carefully

Only use it when you understand the consequences.
In most apps, correct state flow is better than forcing render control.

---

## Exercises (Do These Before Moving On)

1) Add lifecycle logging to two components and describe what triggers each re-render.
2) Fix a component that fetches data too often by adding a guard.
3) Write a short note: when would you use OnInitializedAsync vs OnParametersSetAsync?

---

## Key Takeaways

1. Lifecycle is predictable once you observe it.
2. OnParametersSet can run many times—guard expensive work.
3. Debug lifecycle issues by logging and reproducing, not by guessing.
4. Stable components lead to stable applications.

---

## Next Steps

Next, you'll implement state patterns (URL state + AppState service) so your app remains predictable as it grows.
