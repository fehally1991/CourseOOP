# Lesson 4: QuickGrid - Production Tables for Real Engineering Data

## Learning Objectives

After completing this lesson, you will understand:

- Why naive HTML tables break down with real data volumes
- How to use QuickGrid for sorting and paging
- How to template columns for status, actions, and formatting
- How to keep UI responsive with large datasets
- How to build a dashboard grid that feels like a professional tool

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

### Why Tables Matter in Automation

Engineers live in tables:
- event logs
- alarm lists
- reports
- device inventories

If your table can’t sort, page, or format cleanly, users will export to Excel and ignore your app.

### The Problem with 'just foreach'

A simple loop renders everything:
- slow for large datasets
- hard to maintain formatting
- sorting becomes manual

### QuickGrid Solves the Common 80%

QuickGrid gives you:
- built-in sorting
- paging support
- column templates
- clean separation of data and rendering

You still need good filtering and data shaping, but this is a huge step forward.

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Replace the Project List with a QuickGrid

```razor
@using Microsoft.AspNetCore.Components.QuickGrid

<QuickGrid Items="FilteredProjects">
    <PropertyColumn Property="@(p => p.ProjectName)" Sortable="true" Title="Project" />
    <PropertyColumn Property="@(p => p.Status)" Sortable="true" Title="Status" />
    <PropertyColumn Property="@(p => p.EstimatedHours)" Sortable="true" Title="Hours" />

    <TemplateColumn Title="Actions">
        <button @onclick="() => OpenDetails(context.Id)">Open</button>
    </TemplateColumn>
</QuickGrid>
```

This already feels more like a tool engineers expect.

### Step 2: Template the Status Column

```razor
<TemplateColumn Title="Status" Sortable="true">
    <StatusBadge Status="context.Status" />
</TemplateColumn>
```

Now your styling is consistent across the app.

### Step 3: Add Paging

```razor
<Paginator State="Pagination" />

@code {
    PaginationState Pagination = new() { ItemsPerPage = 20 };
}
```

Paging is not optional when your dataset grows.

---

## Exercises (Do These Before Moving On)

1) Add a sortable column for `Budget` and format it as currency.
2) Add a column that shows a calculated field (e.g., `Budget / EstimatedHours`).
3) Implement a 'row highlight' rule for Critical projects using a template column or row styling.

---

## Key Takeaways

1. Tables are core UX for engineering tools.
2. QuickGrid provides production-grade behavior with minimal code.
3. Template columns let you keep consistent UI components (StatusBadge, Actions).
4. Paging and sorting are key for large datasets.

---

## Next Steps

Next module: you'll learn how Blazor rendering actually works (SSR vs Interactive), and how lifecycle/state decisions prevent hard-to-debug behavior.
