# Lesson 2: Parameters and EventCallback - Clean Parent/Child Communication

## Learning Objectives

After completing this lesson, you will understand:

- How to pass data into components using parameters
- How to raise events from child components using EventCallback
- How to avoid tight coupling between UI pieces
- How to model UI interactions like real signals and commands (automation mindset)
- How to build a filter panel that drives the project list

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

### The Core Rule

In a maintainable Blazor app:

- Parent owns the **state**
- Child receives **inputs** (parameters)
- Child emits **outputs** (events)

This mirrors automation:

- Controller owns state
- Inputs come from sensors
- Outputs drive actuators

### Why not let the child change everything?

Because it becomes impossible to reason about what changed the state.

If you ever debugged a PLC program where 6 rungs write the same tag, you know the pain.

### EventCallback vs Action

Use `EventCallback` because:
- it supports async
- it integrates with the renderer
- it avoids common UI update issues

### Common Patterns

1) **Selection**: user clicks → emit ID
2) **Filtering**: user changes filters → emit filter model
3) **Commands**: Save/Cancel buttons → emit intent, parent decides what to do

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Build a Filter Model

```csharp
public class ProjectFilter
{
    public string? Status { get; set; }
    public string? Site { get; set; }
    public string? Search { get; set; }
}
```

Keep it simple. This is UI state, not domain state.

### Step 2: Create `FiltersPanel` Component

```razor
@* FiltersPanel.razor *@
<div class="filters">
    <input placeholder="Search" @bind="Filter.Search" @bind:event="oninput" />

    <select @bind="Filter.Status">
        <option value="">All</option>
        <option>New</option>
        <option>In Progress</option>
        <option>Complete</option>
    </select>

    <button @onclick="Apply">Apply</button>
</div>

@code {
    [Parameter] public ProjectFilter Filter { get; set; } = new();
    [Parameter] public EventCallback<ProjectFilter> FilterChanged { get; set; }

    private Task Apply() => FilterChanged.InvokeAsync(Filter);
}
```

The child does not fetch data. It just reports intent.

### Step 3: Use it in the Dashboard Page

```razor
<FiltersPanel Filter="Filter" FilterChanged="OnFilterChanged" />

@foreach (var p in FilteredProjects)
{
    <ProjectCard Project="p" ProjectSelected="OnProjectSelected" />
}

@code {
    private ProjectFilter Filter = new();

    private void OnFilterChanged(ProjectFilter f)
    {
        Filter = f;
        ApplyFiltering();
    }
}
```

Now you can debug filtering by setting a breakpoint in one method: `OnFilterChanged`.

---

## Exercises (Do These Before Moving On)

1) Extend `ProjectFilter` to include `MinHours` and update the UI to filter by it.
2) Make `FiltersPanel` emit changes automatically (without Apply) and discuss the tradeoff.
3) Add a `Clear` button that resets the filter and emits the new state.

---

## Key Takeaways

1. Parent owns state; child receives inputs and emits outputs.
2. EventCallback is the standard way to raise UI events in Blazor.
3. Build UI like control systems: predictable signal flow.
4. This pattern prevents 'mystery state changes'.

---

## Next Steps

Next, you'll use **Cascading Values** and **Layout state** to share cross-cutting concerns without turning your code into spaghetti.
