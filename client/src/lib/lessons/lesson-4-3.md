# Lesson 3: Performance Profiling and Optimization

## Learning Objectives

After completing this lesson, you will understand:

- What performance profiling is and why it matters
- Common performance bottlenecks
- Using Visual Studio's profiler
- Memory profiling and garbage collection
- CPU profiling and optimization
- Performance best practices

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

This lesson focuses on professional engineering practices: debugging, tooling, packaging, structure, and habits that make your code maintainable.

### Why it matters

Because the difference between a script and a product is not only code—it is the ability to diagnose, evolve, and ship safely.

### When to use it (and when not to)

Use these practices from day one. Retrofitting quality later is expensive.

### Where you will see it in real systems

Every production environment: versioning, logs, reproducible builds, and clean architecture boundaries.

### How it works (mental model)

You build feedback loops: tests, debugging, profiling, and clean layering so changes are controlled and measurable.

### Performance Matters

**Performance** is how fast your application runs and how efficiently it uses resources. Poor performance means:

- Users wait for operations to complete
- Application feels sluggish
- Server costs increase
- Users abandon the application

### The Performance Mindset

**Premature optimization is the root of all evil.** Don't optimize blindly:

1. **Measure first**: Use profilers to find bottlenecks
2. **Optimize the worst**: Fix the biggest problems first
3. **Verify improvement**: Measure again to confirm
4. **Repeat**: Find the next bottleneck

### Common Performance Bottlenecks

**1. Inefficient Algorithms**

```csharp
// Bad: O(n²) - nested loop
public bool ContainsProject(List<Project> projects, int id)
{
    foreach (var p1 in projects)
    {
        foreach (var p2 in projects)
        {
            if (p1.EntityId == id && p2.EntityId == id)
                return true;
        }
    }
    return false;
}

// Good: O(n) - single loop
public bool ContainsProject(List<Project> projects, int id)
{
    return projects.Any(p => p.EntityId == id);
}
```

**2. Unnecessary Allocations**

```csharp
// Bad: Creates new list every iteration
public decimal CalculateTotalBudget(List<Project> projects)
{
    decimal total = 0;
    foreach (var project in projects)
    {
        var filtered = projects.Where(p => p.Status == "Active").ToList();
        total += filtered.Sum(p => p.Budget);
    }
    return total;
}

// Good: Calculate once
public decimal CalculateTotalBudget(List<Project> projects)
{
    return projects
        .Where(p => p.Status == "Active")
        .Sum(p => p.Budget);
}
```

**3. Database Queries**

```csharp
// Bad: N+1 queries
public void DisplayProjects(List<int> projectIds)
{
    foreach (var id in projectIds)
    {
        var project = database.GetProject(id);  // Query for each ID
        Console.WriteLine(project.ProjectName);
    }
}

// Good: Single query
public void DisplayProjects(List<int> projectIds)
{
    var projects = database.GetProjects(projectIds);  // One query
    foreach (var project in projects)
    {
        Console.WriteLine(project.ProjectName);
    }
}
```

**4. String Concatenation**

```csharp
// Bad: Creates new string each time
public string BuildReport(List<Project> projects)
{
    string report = "";
    foreach (var project in projects)
    {
        report += project.ProjectName + "\n";  // New string each iteration
    }
    return report;
}

// Good: Use StringBuilder
public string BuildReport(List<Project> projects)
{
    var sb = new StringBuilder();
    foreach (var project in projects)
    {
        sb.AppendLine(project.ProjectName);
    }
    return sb.ToString();
}
```

### Memory Profiling

**Memory** is a limited resource. Poor memory usage causes:

- Out of memory exceptions
- Garbage collection pauses
- Slow application

**Garbage Collection** (GC) automatically frees unused memory:

```csharp
public void ProcessProjects()
{
    var projects = new List<Project>();
    // ... populate projects ...
    
    // projects goes out of scope
    // GC collects it
}  // GC may run here
```

**Memory leaks** happen when objects aren't freed:

```csharp
// Bad: Event handler not unsubscribed
public class ProjectForm
{
    private ProjectManager manager;
    
    public ProjectForm()
    {
        manager = new ProjectManager();
        manager.ProjectChanged += OnProjectChanged;  // Subscribed
    }
    
    // Never unsubscribed - memory leak!
}

// Good: Unsubscribe
public class ProjectForm : IDisposable
{
    private ProjectManager manager;
    
    public ProjectForm()
    {
        manager = new ProjectManager();
        manager.ProjectChanged += OnProjectChanged;
    }
    
    public void Dispose()
    {
        manager.ProjectChanged -= OnProjectChanged;  // Unsubscribed
    }
}
```

### CPU Profiling

**CPU profiling** measures which methods use the most processing time:

```
Method                      Time      Calls
SaveAllProjects()          5000ms    1
  ├─ SaveProject()         4950ms    100
  │   ├─ Validate()        2500ms    100
  │   └─ DatabaseSave()    2450ms    100
  └─ UpdateUI()             50ms     1
```

The profiler shows that SaveProject is the bottleneck.

### The Profiler: Your Tool

Visual Studio includes a profiler that measures:

- **CPU Time**: Which methods use CPU
- **Memory**: Which objects use memory
- **Allocations**: How many objects are created
- **Call Stack**: How methods call each other

### Performance Best Practices

**1. Use Appropriate Collections**

| Collection | Best For |
|-----------|----------|
| `List<T>` | Sequential access, dynamic size |
| `Dictionary<K,V>` | Key-based lookup |
| `HashSet<T>` | Unique items, fast lookup |
| `Queue<T>` | FIFO operations |
| `Stack<T>` | LIFO operations |

**2. Avoid LINQ in Loops**

```csharp
// Bad: LINQ executed every iteration
foreach (var project in projects)
{
    var active = projects.Where(p => p.Status == "Active").Count();
}

// Good: Calculate once
var activeCount = projects.Where(p => p.Status == "Active").Count();
foreach (var project in projects)
{
    // Use activeCount
}
```

**3. Use Async for I/O**

```csharp
// Bad: Blocks thread
public void SaveProject(Project project)
{
    database.Save(project);  // Blocks
}

// Good: Async
public async Task SaveProjectAsync(Project project)
{
    await database.SaveAsync(project);  // Doesn't block
}
```

**4. Cache Results**

```csharp
// Bad: Recalculate every time
public decimal GetTotalBudget()
{
    return projects.Sum(p => p.Budget);
}

// Good: Cache
private decimal cachedBudget;
private bool budgetDirty = true;

public decimal GetTotalBudget()
{
    if (budgetDirty)
    {
        cachedBudget = projects.Sum(p => p.Budget);
        budgetDirty = false;
    }
    return cachedBudget;
}
```

---

## Part 2: Profiling in Practice (Practice - 40%)

### Using the Visual Studio Profiler

1. **Start profiling**: Debug → Performance Profiler
2. **Select profiler**: CPU Usage or Memory Usage
3. **Run application**: Perform operations
4. **Stop profiling**: Stop button
5. **Analyze results**: View report

### CPU Profiling Example

```csharp
public class ProjectManager
{
    public void ProcessAllProjects()
    {
        var projects = GetAllProjects();  // 10ms
        
        foreach (var project in projects)
        {
            ValidateProject(project);     // 100ms per project
            SaveProject(project);          // 50ms per project
        }
        
        UpdateUI();                        // 5ms
    }
    
    private void ValidateProject(Project project)
    {
        // Complex validation - 100ms
        for (int i = 0; i < 1000000; i++)
        {
            Math.Sqrt(i);  // Expensive operation
        }
    }
}
```

Profiler output shows ValidateProject uses 90% of time. Optimize it first.

### Memory Profiling Example

```csharp
public void LoadAllProjects()
{
    var projects = new List<Project>();
    
    for (int i = 0; i < 1000000; i++)
    {
        var project = new Project { ProjectName = $"Project {i}" };
        projects.Add(project);
    }
    
    // Memory usage: ~50MB
    // GC collections: Multiple
}

// Optimized: Use array if size is known
public void LoadAllProjects()
{
    var projects = new Project[1000000];
    
    for (int i = 0; i < 1000000; i++)
    {
        projects[i] = new Project { ProjectName = $"Project {i}" };
    }
    
    // Memory usage: ~50MB (same)
    // GC collections: None (array is fixed size)
}
```

### Real Project Connection

In the Engineering Project Manager:

1. **Profile database queries**: Find slow queries
2. **Optimize calculations**: Cache budget calculations
3. **Reduce allocations**: Use object pooling for frequently created objects
4. **Async I/O**: Make database operations async
5. **Memory management**: Monitor for memory leaks

---

## Key Takeaways

1. **Measure first**: Use profilers, don't guess
2. **Optimize bottlenecks**: Fix the worst problems first
3. **Algorithms matter**: Choose efficient algorithms
4. **Memory management**: Avoid leaks and unnecessary allocations
5. **Async for I/O**: Don't block threads
6. **Cache results**: Avoid recalculating

---

## Next Steps

In the next lesson, you'll learn about **Best Practices and Project Structure**—how to organize your code for both WinForms and Blazor applications.
