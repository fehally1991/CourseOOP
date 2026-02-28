# Lesson 3: Routing and Navigation - URLs as an Interface Contract

## Learning Objectives

After completing this lesson, you will understand:

- How routing works in Blazor and why URLs matter in real applications
- Route parameters and constraints (e.g., `/projects/{id:int}`)
- How to build links safely and navigate programmatically
- How query strings can represent filter state (shareable dashboard links)
- How to implement a Project Details page driven by route parameters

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

### The URL Is Not “Just a Detail”

In WinForms, navigation is internal. Users can’t “bookmark” a screen.

In web apps, the URL is part of your product:

- Support can ask: “Send me the link where you see the problem”
- A user can save `/projects/42` and open it later
- A user can share a filtered view like `/projects?status=In%20Progress`

This is why routing is a design decision, not just syntax.

### Route Templates and Constraints

A page becomes routable with `@page`.

Simple route:

```razor
@page "/projects"
```

Route with parameter:

```razor
@page "/projects/{id:int}"
```

The constraint `:int` protects you from invalid matches and reduces ambiguity.

### Navigation Patterns

You’ll use two main patterns:

#### Declarative navigation (links)

Use links when the user is clicking something.

#### Programmatic navigation

Use `NavigationManager` when navigation is triggered by logic (save/cancel).

### Query String as State

A very practical pattern is: store dashboard filters in the URL.

Example:

- `/projects?status=In%20Progress`
- `/projects?site=Astoria%20Annex`

This is similar to “saving a filter preset” in an HMI/SCADA screen — except the URL is the preset.

---

## Part 2: Implementing Project Details and Shareable Filters (Practice - 40%)

### Step 1: Create the Project Details Page

Create `ProjectDetails.razor`:

```razor
@page "/projects/{id:int}"

<h1>Project Details</h1>

@if (Project == null)
{
    <p>Project not found.</p>
}
else
{
    <h2>@Project.ProjectName</h2>
    <p><strong>Site:</strong> @Project.SiteName</p>
    <p><strong>Status:</strong> @Project.Status</p>
    <p><strong>Hours:</strong> @Project.EstimatedHours</p>
}

@code {
    [Parameter] public int id { get; set; }

    private ProjectDto? Project;

    protected override void OnParametersSet()
    {
        // Temporary lookup from a local list (we will replace this with services later)
        var all = new List<ProjectDto>
        {
            new ProjectDto { Id = 1, ProjectName = "Substation Upgrade", SiteName = "Site A", Status = "In Progress", EstimatedHours = 120 },
            new ProjectDto { Id = 2, ProjectName = "Microgrid Commissioning", SiteName = "Site B", Status = "New", EstimatedHours = 80 },
        };

        Project = all.Find(p => p.Id == id);
    }
}
```

### Step 2: Link to Details from ProjectCard

In `ProjectCard.razor`:

```razor
<a href="/projects/@Project.Id">Open</a>
```

Later, you might use `NavLink` or `NavigationManager`, but a simple anchor is perfect to start.

### Step 3: Implement Shareable Filtering via Query String

On `/projects`, define a query string parameter:

```razor
@page "/projects"
@using Microsoft.AspNetCore.Components

<h1>Projects</h1>

@foreach (var p in Filtered)
{
    <ProjectCard Project="p" />
}

@code {
    [SupplyParameterFromQuery(Name = "status")]
    public string? Status { get; set; }

    private List<ProjectDto> All = new()
    {
        new ProjectDto { Id = 1, ProjectName = "Substation Upgrade", SiteName = "Site A", Status = "In Progress", EstimatedHours = 120 },
        new ProjectDto { Id = 2, ProjectName = "Microgrid Commissioning", SiteName = "Site B", Status = "New", EstimatedHours = 80 },
    };

    private List<ProjectDto> Filtered => string.IsNullOrWhiteSpace(Status)
        ? All
        : All.Where(p => p.Status == Status).ToList();
}
```

Now `/projects?status=New` becomes a real, shareable view.

---

## Exercises (Do These Before Moving On)

1) **Add a Site Filter**
Implement `site` as a query parameter and filter by `SiteName`.

2) **Add a “Back to Projects” Link**
On ProjectDetails, add a link back to `/projects`.

3) **Route Design**
Write down your route plan for:
- Create project
- Edit project
- Project list with filters

---

## Key Takeaways

1. URLs are part of the product: they enable bookmarking, sharing, and support workflows.
2. Route parameters + constraints make navigation safe and predictable.
3. Query strings are a practical way to represent filter state.
4. Routing is a contract — design it intentionally.

---

## Next Steps

Next lesson, you will build Create/Edit forms with validation and a predictable save/cancel flow.
