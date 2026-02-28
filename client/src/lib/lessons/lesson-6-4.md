# Lesson 4: Forms and Validation - Create and Edit Projects Like a Real App

## Learning Objectives

After completing this lesson, you will understand:

- How Blazor forms work (`EditForm`) and how they differ from WinForms input handling
- Model validation with DataAnnotations and why it matters in production systems
- How to build a reusable `ProjectForm` component for both Create and Edit flows
- How to handle save/cancel navigation predictably
- How to keep UI validation and business rules aligned (without duplicating logic everywhere)

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

A **form** is controlled input + validation + a submit action.
In Blazor, `EditForm` provides a structured way to:
- bind UI fields to a model
- validate the model (DataAnnotations or custom validators)
- handle submit events safely

### Why it matters

CRUD forms are where business tools live:
- create/edit projects
- change statuses
- update budgets and hours

Without a good form system, you get:
- inconsistent validation rules
- unclear errors for the user
- broken data in the database

### When to use it (and when not to)

Use `EditForm` when:
- you are editing a model with multiple fields
- you need validation and feedback

Avoid building manual form logic when:
- the framework already solves it reliably

### Where you will see it in real systems

- admin panels
- commissioning/config tools
- work order and reporting systems

### How it works (mental model)

A form is a state machine:
- user edits fields → model changes
- validation runs → errors appear/disappear
- submit attempts → either reject with messages or accept and persist

### Common pitfalls

- validating only in the UI (server must enforce rules too)
- forgetting to handle async submit properly (double submits)
- mixing UI formatting logic into the domain model

---

## Part 2: Implementing Create/Edit Forms (Practice - 40%)

### Step 1: Create a Form Model With DataAnnotations

```csharp
using System.ComponentModel.DataAnnotations;

public class ProjectFormModel
{
    public int Id { get; set; }

    [Required]
    [StringLength(80, MinimumLength = 3)]
    public string ProjectName { get; set; } = "";

    [Required]
    [StringLength(80)]
    public string SiteName { get; set; } = "";

    [Required]
    public string Status { get; set; } = "New";

    [Range(1, 5000)]
    public int EstimatedHours { get; set; } = 1;
}
```

### Step 2: Build a Reusable ProjectForm Component

Create `ProjectForm.razor`:

```razor
@using System.ComponentModel.DataAnnotations

<EditForm Model="Model" OnValidSubmit="HandleValidSubmit">
    <DataAnnotationsValidator />
    <ValidationSummary />

    <div>
        <label>Project Name</label>
        <InputText @bind-Value="Model.ProjectName" />
        <ValidationMessage For="() => Model.ProjectName" />
    </div>

    <div>
        <label>Site Name</label>
        <InputText @bind-Value="Model.SiteName" />
        <ValidationMessage For="() => Model.SiteName" />
    </div>

    <div>
        <label>Status</label>
        <InputSelect @bind-Value="Model.Status">
            <option value="New">New</option>
            <option value="In Progress">In Progress</option>
            <option value="Complete">Complete</option>
        </InputSelect>
        <ValidationMessage For="() => Model.Status" />
    </div>

    <div>
        <label>Estimated Hours</label>
        <InputNumber @bind-Value="Model.EstimatedHours" />
        <ValidationMessage For="() => Model.EstimatedHours" />
    </div>

    <div style="margin-top: 12px;">
        <button type="submit">Save</button>
        <button type="button" @onclick="OnCancelClicked">Cancel</button>
    </div>
</EditForm>

@code {
    [Parameter] public ProjectFormModel Model { get; set; } = new();

    [Parameter] public EventCallback<ProjectFormModel> OnSave { get; set; }
    [Parameter] public EventCallback OnCancel { get; set; }

    private async Task HandleValidSubmit()
    {
        await OnSave.InvokeAsync(Model);
    }

    private async Task OnCancelClicked()
    {
        await OnCancel.InvokeAsync();
    }
}
```

### Step 3: Create the “New Project” Page

Create `NewProject.razor`:

```razor
@page "/projects/new"
@inject NavigationManager Nav

<h1>New Project</h1>

<ProjectForm Model="Model" OnSave="Save" OnCancel="Cancel" />

@code {
    private ProjectFormModel Model = new();

    private Task Save(ProjectFormModel model)
    {
        // For now, just pretend we saved it
        // Next modules will replace this with a real service/repository.
        Nav.NavigateTo("/projects");
        return Task.CompletedTask;
    }

    private Task Cancel()
    {
        Nav.NavigateTo("/projects");
        return Task.CompletedTask;
    }
}
```

### Step 4: Create the “Edit Project” Page

Create `EditProject.razor`:

```razor
@page "/projects/{id:int}/edit"
@inject NavigationManager Nav

<h1>Edit Project</h1>

@if (!Loaded)
{
    <p>Loading...</p>
}
else
{
    <ProjectForm Model="Model" OnSave="Save" OnCancel="Cancel" />
}

@code {
    [Parameter] public int id { get; set; }

    private bool Loaded;
    private ProjectFormModel Model = new();

    protected override void OnParametersSet()
    {
        // Temporary “load”
        Model = new ProjectFormModel
        {
            Id = id,
            ProjectName = "Substation Upgrade",
            SiteName = "Site A",
            Status = "In Progress",
            EstimatedHours = 120
        };

        Loaded = true;
    }

    private Task Save(ProjectFormModel model)
    {
        Nav.NavigateTo($"/projects/{id}");
        return Task.CompletedTask;
    }

    private Task Cancel()
    {
        Nav.NavigateTo($"/projects/{id}");
        return Task.CompletedTask;
    }
}
```

---

## Exercises (Do These Before Moving On)

1) **Add a “Danger Zone” Rule**
If status is `Complete`, prevent EstimatedHours from being edited (UI-level rule).

2) **Add a Validation Rule**
Add a custom validation:
- ProjectName cannot contain the word “Test”

3) **Create a Consistent Flow**
Ensure every page has:
- clear save/cancel navigation
- no “dead ends” (user can always go back)

---

## Key Takeaways

1. Forms are controlled entry points — treat them as critical infrastructure.
2. `EditForm` + DataAnnotations provide scalable validation.
3. Reusable form components prevent copy/paste and drift.
4. Navigation after save/cancel must be predictable (production UX rule).

---

## Next Steps

In the next module, you will start thinking in components at scale and build a UI structure that stays maintainable as features grow.
