# Lesson 3: Cascading Values and Layout State - Share Without Chaos

## Learning Objectives

After completing this lesson, you will understand:

- When to use cascading parameters (and when not to)
- How to share user/site context across many pages
- How to avoid 'global variables' in UI form
- How Layouts work in Blazor and why they matter
- How to keep state observable and testable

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

### Cascading is Powerful (and Dangerous)

A cascading value is like a broadcast signal:

- easy to access everywhere
- easy to abuse

If you ever used a global tag in a PLC program and later regretted it, you understand.

### When Cascading is the Right Choice

Use cascading for **cross-cutting UI context**:
- selected site
- theme settings
- user profile/permissions
- app-wide notifications

Do NOT cascade:
- business data collections
- large models that change constantly
- anything that makes components hard to reuse

### Layout as the UI 'Backplane'

Layouts are like the cabinet backplane:
- common structure
- shared services
- consistent navigation

### Make State Observable

If you share state, you need a predictable update mechanism:
- a small AppState service
- events or notifications

This prevents stale UI and mysterious refreshes.

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Create a Simple `AppState`

```csharp
public class AppState
{
    public string SelectedSite { get; private set; } = "All";
    public event Action? Changed;

    public void SetSite(string site)
    {
        SelectedSite = site;
        Changed?.Invoke();
    }
}
```

This is the smallest useful observable state.

### Step 2: Register `AppState` in DI

In `Program.cs`:

```csharp
builder.Services.AddSingleton<AppState>();
```

Singleton is fine for UI state in a single app instance.

### Step 3: Cascade it from the Layout

```razor
@* MainLayout.razor *@
@inject AppState AppState

<CascadingValue Value="AppState">
    @Body
</CascadingValue>
```

Now every page can access AppState without passing it through 10 layers of parameters.

### Step 4: Consume it in a Page and React to Changes

```razor
@implements IDisposable
[CascadingParameter] public AppState AppState { get; set; } = default!;

<p>Selected site: @AppState.SelectedSite</p>

@code {
    protected override void OnInitialized()
    {
        AppState.Changed += OnStateChanged;
    }

    private void OnStateChanged() => InvokeAsync(StateHasChanged);

    public void Dispose()
    {
        AppState.Changed -= OnStateChanged;
    }
}
```

This is the UI version of subscribing/unsubscribing to events correctly.

---

## Exercises (Do These Before Moving On)

1) Add a site selector dropdown in the layout that calls `AppState.SetSite(site)`.
2) Use `AppState.SelectedSite` to filter the dashboard projects.
3) Identify one place where cascading would be a bad choice, and explain why.

---

## Key Takeaways

1. Cascading values solve 'shared context', not 'shared everything'.
2. Layouts are the right place for app-wide wiring.
3. Shared state must be observable to avoid stale UI.
4. Subscribe/unsubscribe to avoid leaks and duplicate updates.

---

## Next Steps

Next, you'll upgrade your UI tables using **QuickGrid** so your dashboard behaves like a real production tool (sorting, paging, templating).
