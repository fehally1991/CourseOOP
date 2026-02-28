# Lesson 1: Collections and Generics - Managing Multiple Objects

## Learning Objectives

After completing this lesson, you will understand:

- Why collections are essential for managing multiple objects
- Generic types and type safety with `List<T>`, `Dictionary<TKey, TValue>`, and `HashSet<T>`
- The collection hierarchy: `IEnumerable<T>`, `ICollection<T>`, `IList<T>`
- Performance characteristics of different collection types
- How to choose the right collection for your needs
- Real-world examples using the Engineering Project Manager system

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

A **collection** holds multiple items of the same type.

In real applications, you rarely work with single objects. You work with lists of projects, lists of devices, lists of alarms.

The core collections you must master:

- `List<T>`: ordered items, fast iteration
- `Dictionary<TKey, TValue>`: fast lookup by key (Id → object)
- `HashSet<T>`: uniqueness
- `Queue<T>` / `Stack<T>`: pipelines and LIFO/FIFO processing

### Why it matters

Your system’s performance and clarity depends on picking the right structure.

Using a `List<T>` when you need key-based lookup leads to slow code and messy loops.
Using a `Dictionary` when order matters leads to confusing UI behavior.

### When to use it (and when not to)

- Use `List<T>` for UI lists and ordered data.
- Use `Dictionary` when you need fast access by a key (ProjectId, DeviceId).
- Use `HashSet` when duplicates are not allowed (unique tag names, unique site codes).

Avoid:

- storing everything in a list and searching with `FirstOrDefault()` everywhere
- using a dictionary when a list is fine (overcomplicates simple cases)

### Where you will see it in real systems

- dashboards (lists)
- config registries (dictionary)
- uniqueness constraints (hash sets)
- background pipelines (queues)

### How it works (mental model)

Choose the collection based on the operations you do most:
- iteration
- lookup
- add/remove
- uniqueness

---

## Part 2: Implementing Collections (Practice - 40%)

In this practice section, you will build a small in-memory data layer for the Engineering Project Manager.

### Step 1: Build a Project Repository (List + Dictionary)

Goal:

- Keep insertion order for UI display (`List<Project>`)
- Keep fast access by ID (`Dictionary<int, Project>`)

```csharp
public class ProjectRepository
{
    private readonly List<Project> projects = new();
    private readonly Dictionary<int, Project> byId = new();

    public void Add(Project project)
    {
        if (project == null)
            throw new ArgumentNullException(nameof(project));

        if (byId.ContainsKey(project.Id))
            throw new InvalidOperationException($"Project with ID {project.Id} already exists");

        projects.Add(project);
        byId.Add(project.Id, project);
    }

    public bool Remove(int id)
    {
        if (!byId.TryGetValue(id, out var project))
            return false;

        byId.Remove(id);
        projects.Remove(project); // O(n) but acceptable for small/medium lists
        return true;
    }

    public Project? GetById(int id)
    {
        byId.TryGetValue(id, out var project);
        return project;
    }

    public IReadOnlyList<Project> GetAll()
    {
        return projects;
    }

    public List<Project> FindByStatus(string status)
    {
        // We'll use loops here; LINQ comes next lesson.
        var result = new List<Project>();

        foreach (var p in projects)
        {
            if (p.Status == status)
                result.Add(p);
        }

        return result;
    }
}
```

Why this design works:

- The UI can iterate through `GetAll()` in insertion order.
- A details screen can instantly load a project by ID.

### Step 2: Track Unique Data with HashSet

Now track unique site names (or unique customer names).

```csharp
public class SiteRegistry
{
    private readonly HashSet<string> sites = new(StringComparer.OrdinalIgnoreCase);

    public bool AddSite(string name)
    {
        if (string.IsNullOrWhiteSpace(name))
            return false;

        // Returns false if it already existed
        return sites.Add(name.Trim());
    }

    public bool HasSite(string name)
    {
        if (string.IsNullOrWhiteSpace(name))
            return false;

        return sites.Contains(name.Trim());
    }

    public IReadOnlyCollection<string> GetAllSites()
    {
        return sites;
    }
}
```

Notice we used `StringComparer.OrdinalIgnoreCase` so "Astoria" and "ASTORIA" are treated as the same site.

### Step 3: Model a Common Automation Use Case (Event Code Dictionary)

In automation, you constantly map codes to meaning:

- SER event code → description
- status bit → meaning
- alarm number → message

A dictionary is perfect for this.

```csharp
public class EventCodeCatalog
{
    private readonly Dictionary<int, string> codeToDescription = new();

    public void Register(int code, string description)
    {
        if (string.IsNullOrWhiteSpace(description))
            throw new ArgumentException("Description is required", nameof(description));

        codeToDescription[code] = description.Trim();
    }

    public string GetDescription(int code)
    {
        if (codeToDescription.TryGetValue(code, out var desc))
            return desc;

        return "Unknown event";
    }
}
```

### Exercises (Do These Before Moving On)

1) **ProjectRepository Enhancements**

- Add a method `UpdateStatus(int id, string status)`
- Add validation so status must be one of: `"New"`, `"In Progress"`, `"Complete"`

2) **Performance Thought Exercise**

Your system loads 10,000 projects from a file.

- Would you store them only in a `List<Project>`?
- Or would you also build a `Dictionary<int, Project>`?

Write a short explanation using the concepts from this lesson.

3) **Automation Mapping**

Create an `AlarmCatalog` using `Dictionary<int, string>`:

- Register a few alarm IDs and descriptions
- Write a method `GetAlarmMessage(int id)`
- Return a default message if missing

---

## Key Takeaways

1. **Collections let your system scale**: from 3 objects to 3,000 objects
2. **Generics provide safety**: fewer runtime surprises, more compile-time guarantees
3. **Choose the right tool**:
   - `List<T>` for order
   - `Dictionary<TKey, TValue>` for fast lookup
   - `HashSet<T>` for uniqueness
4. **Interfaces matter**: program to `IEnumerable<T>` / `ICollection<T>` / `IList<T>` when appropriate

---

## Next Steps

In the next lesson, you'll learn how to query and transform collections using **LINQ**.
