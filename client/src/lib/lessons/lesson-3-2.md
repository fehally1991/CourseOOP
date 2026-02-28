# Lesson 2: LINQ - Querying and Transforming Data

## Learning Objectives

After completing this lesson, you will understand:

- What LINQ is and why it's powerful for working with collections
- Method syntax vs. query syntax
- Core LINQ operations: Where, Select, OrderBy, GroupBy, Join, Aggregate
- Deferred execution and its performance implications
- LINQ to Objects vs. LINQ to Entities
- Composing complex queries from simple pieces
- Real-world reporting and analysis examples

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

**LINQ** is a set of query operators that let you shape data in a readable way.

You can:
- filter (`Where`)
- transform (`Select`)
- sort (`OrderBy`)
- group (`GroupBy`)
- aggregate (`Sum`, `Count`, `Average`)

### Why it matters

Engineering tools constantly reshape data:
- “show only In Progress projects for Site A”
- “group by status and count totals”
- “sort by risk descending”

LINQ expresses intent clearly and reduces loop bugs.

### When to use it (and when not to)

Use LINQ when:
- you are doing data shaping
- you want readable, declarative code

Avoid LINQ when:
- you need heavy side effects (LINQ is for queries, not actions)
- you are in a tight performance loop where allocations matter

### Where you will see it in real systems

- dashboard filtering
- report summaries
- exporting data in different shapes

### How it works (mental model)

LINQ builds pipelines:
- filter → transform → order → materialize (`ToList()`)

Keep pipelines short and named if they become complex.

---

## Part 2: Implementing LINQ (Practice - 40%)

### Real Project Queries

```csharp
public class ProjectAnalyzer
{
    private List<Project> projects;
    private List<Employee> employees;
    
    public ProjectAnalyzer(List<Project> projects, List<Employee> employees)
    {
        this.projects = projects;
        this.employees = employees;
    }
    
    // Find projects over budget
    public List<Project> GetOverBudgetProjects()
    {
        return projects
            .Where(p => p.SpentHours > p.BudgetedHours)
            .OrderByDescending(p => p.SpentHours - p.BudgetedHours)
            .ToList();
    }
    
    // Get projects by status
    public List<Project> GetProjectsByStatus(string status)
    {
        return projects
            .Where(p => p.Status == status)
            .OrderBy(p => p.ProjectName)
            .ToList();
    }
    
    // Get critical projects with high hours
    public List<Project> GetCriticalHighHourProjects()
    {
        return projects
            .OfType<CriticalProject>()
            .Where(p => p.SpentHours > 100)
            .ToList();
    }
    
    // Group projects by status with counts
    public List<object> GetProjectsByStatusSummary()
    {
        return projects
            .GroupBy(p => p.Status)
            .Select(g => new 
            { 
                Status = g.Key, 
                Count = g.Count(),
                TotalBudget = g.Sum(p => p.BudgetedHours),
                TotalSpent = g.Sum(p => p.SpentHours)
            })
            .OrderBy(x => x.Status)
            .ToList()
            .Cast<object>()
            .ToList();
    }
    
    // Find employees assigned to multiple projects
    public List<Employee> GetBusyEmployees()
    {
        return employees
            .Where(e => e.AssignedProjectIds.Count > 1)
            .OrderByDescending(e => e.AssignedProjectIds.Count)
            .ToList();
    }
    
    // Get project costs by type
    public List<object> GetCostsByProjectType()
    {
        return projects
            .GroupBy(p => p.GetType().Name)
            .Select(g => new 
            { 
                ProjectType = g.Key,
                Count = g.Count(),
                TotalCost = g.Sum(p => p.CalculateCost(50))
            })
            .OrderByDescending(x => x.TotalCost)
            .ToList()
            .Cast<object>()
            .ToList();
    }
    
    // Complex analysis: projects with most hours per budget
    public List<object> GetMostEfficientProjects()
    {
        return projects
            .Where(p => p.BudgetedHours > 0)
            .Select(p => new 
            { 
                Project = p.ProjectName,
                Efficiency = p.SpentHours / p.BudgetedHours,
                Status = p.Status
            })
            .OrderBy(x => x.Efficiency)
            .ToList()
            .Cast<object>()
            .ToList();
    }
}
```

### Usage Examples

```csharp
// Create analyzer
ProjectAnalyzer analyzer = new ProjectAnalyzer(projects, employees);

// Find over budget projects
var overBudget = analyzer.GetOverBudgetProjects();
foreach (var p in overBudget)
{
    Console.WriteLine($"{p.ProjectName}: {p.SpentHours - p.BudgetedHours} hours over");
}

// Get summary by status
var summary = analyzer.GetProjectsByStatusSummary();
foreach (var item in summary)
{
    Console.WriteLine(item);
}

// Find busy employees
var busy = analyzer.GetBusyEmployees();
foreach (var e in busy)
{
    Console.WriteLine($"{e.Name}: {e.AssignedProjectIds.Count} projects");
}

// Get costs by type
var costs = analyzer.GetCostsByProjectType();
foreach (var item in costs)
{
    Console.WriteLine(item);
}
```

### Real Project Connection

In the Engineering Project Manager:

1. **Reporting**: Generate reports using LINQ queries
2. **Analysis**: Find trends, patterns, and anomalies
3. **Filtering**: Find projects by various criteria
4. **Aggregation**: Calculate totals, averages, counts
5. **Grouping**: Organize data by status, type, employee

---

## Key Takeaways

1. **LINQ is declarative**: Say what you want, not how to do it
2. **Method syntax is flexible**: Chain operations together
3. **Deferred execution**: Queries execute when enumerated
4. **Composition**: Build complex queries from simple pieces
5. **Type-safe**: Compiler catches errors
6. **Works with any collection**: Lists, arrays, databases

---

## Next Steps

In the next lesson, you'll learn about **Async/Await**—how to write responsive applications that don't block the UI.
