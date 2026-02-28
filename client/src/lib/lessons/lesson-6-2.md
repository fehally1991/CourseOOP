# Lesson 2: Razor Fundamentals - Rendering Real Data in the Dashboard

## Learning Objectives

After completing this lesson, you will understand:

- The Razor syntax you will use every day in Blazor (`@`, code blocks, expressions)
- How to render lists and conditionals cleanly
- How to create reusable components (the Blazor version of reusable UserControls)
- How to structure simple view models for UI rendering without overengineering
- How to build a **Project Card** component for the Engineering Project Manager dashboard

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

### Razor Is “HTML + C#” With Rules

Razor lets you combine:

- Markup (what the user sees)
- C# logic (what decides what gets rendered)

The important mindset is:

> Your Razor file should be mostly “UI structure” — not business logic.

Business logic stays in your domain/services (just like in Phase 1).

### Core Razor Patterns You Need

#### Expressions

```razor
<h2>@project.ProjectName</h2>
```

#### Code blocks

```razor
@code {
    private int count = 0;
}
```

#### Conditionals

```razor
@if (project.Status == "In Progress")
{
    <span>Active</span>
}
else
{
    <span>Idle</span>
}
```

#### Loops (render lists)

```razor
@foreach (var project in Projects)
{
    <div>@project.ProjectName</div>
}
```

### Components: Reuse Without Copy/Paste

In WinForms, you probably did this:

- Build a summary panel once
- Copy/paste it and tweak it
- Eventually you regret it

In Blazor, you fix that by making a component:

- `ProjectCard.razor`
- `StatusBadge.razor`

Each component has:

- Parameters (inputs)
- Events (outputs)
- A clear responsibility (SRP applied to UI)

### Keep UI Logic Thin (A Simple Rule)

If your Razor file starts to feel like a “controller” with lots of logic, pause and ask:

- Should this be a service?
- Should this be a method in the domain model?
- Should this be a computed property?

This is the same discipline you practiced with OOP.

---

## Part 2: Building the Dashboard Rendering (Practice - 40%)

In this practice, you will build a dashboard that renders a list of projects using reusable components.

### Step 1: Create a Simple Project DTO for UI

For now, keep it simple:

```csharp
public class ProjectDto
{
    public int Id { get; set; }
    public string ProjectName { get; set; } = "";
    public string SiteName { get; set; } = "";
    public string Status { get; set; } = "New";
    public int EstimatedHours { get; set; }
}
```

### Step 2: Create a ProjectCard Component

Create `ProjectCard.razor`:

```razor
<div class="project-card">
    <div class="header">
        <h3>@Project.ProjectName</h3>
        <StatusBadge Status="@Project.Status" />
    </div>

    <div class="body">
        <div><strong>Site:</strong> @Project.SiteName</div>
        <div><strong>Hours:</strong> @Project.EstimatedHours</div>
    </div>

    <div class="footer">
        <a href="/projects/@Project.Id">Open</a>
    </div>
</div>

@code {
    [Parameter] public ProjectDto Project { get; set; } = new();
}
```

### Step 3: Create a StatusBadge Component

Create `StatusBadge.razor`:

```razor
<span class="status @CssClass">@Status</span>

@code {
    [Parameter] public string Status { get; set; } = "New";

    private string CssClass => Status switch
    {
        "New" => "status-new",
        "In Progress" => "status-inprogress",
        "Complete" => "status-complete",
        _ => "status-unknown"
    };
}
```

### Step 4: Render the Dashboard List

On your Dashboard page:

```razor
@page "/"

<h1>Engineering Project Manager</h1>

@if (Projects.Count == 0)
{
    <p>No projects yet.</p>
}
else
{
    <div class="grid">
        @foreach (var p in Projects)
        {
            <ProjectCard Project="p" />
        }
    </div>
}

@code {
    private List<ProjectDto> Projects = new()
    {
        new ProjectDto { Id = 1, ProjectName = "Substation Upgrade", SiteName = "Site A", Status = "In Progress", EstimatedHours = 120 },
        new ProjectDto { Id = 2, ProjectName = "Microgrid Commissioning", SiteName = "Site B", Status = "New", EstimatedHours = 80 },
    };
}
```

At this stage, hard-coded data is fine. We are validating the UI structure and component boundaries.

---

## Exercises (Do These Before Moving On)

1) **Add a New Field**
Add `CustomerName` to the DTO and display it in `ProjectCard`.

2) **Add an Empty State**
If the list is empty, render a CTA link to `/projects/new` (you will implement later).

3) **Refactor Responsibility**
If you find formatting logic in the page, move it to:
- computed properties, or
- helper methods, or
- the component itself

---

## Key Takeaways

1. Razor is **HTML + C#**, but your files should stay UI-focused.
2. Components are the clean replacement for “copy/paste UI”.
3. Use parameters to pass data down.
4. Keep business logic out of Razor — same discipline as Phase 1.

---

## Next Steps

Next lesson, you will make navigation real: routing, route parameters, and a Project Details page.
