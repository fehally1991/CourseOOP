# Lesson 2: Polymorphism in Action - Designing Flexible Systems

## Learning Objectives

After completing this lesson, you will understand:

- What polymorphism means and why it enables flexible code
- Static vs. dynamic polymorphism
- How polymorphism allows writing generic code
- The Open/Closed Principle
- Common polymorphism patterns
- How to use polymorphism in the Project Manager system

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

**Polymorphism** means “many forms”. In C#, it is the ability to call the same method on a base type (or interface) and have the runtime execute the correct implementation for the actual object.

Think: you have **one command**, but different devices execute it differently.

### Why it matters

Polymorphism is how you scale behavior without turning your code into a jungle of `if / else`:

- Today you have 2 project types
- Tomorrow you have 8
- If you use conditionals everywhere, every new type forces you to edit old code

With polymorphism, the old code stays stable. You add new behavior by adding a new type.

### When to use it (and when not to)

Use polymorphism when:

- you have a family of behaviors under one concept (render, calculate, validate, export)
- new variants will be added over time
- you want to keep call sites simple and stable

Avoid it when:

- there will never be more than 1–2 cases and it truly won’t grow
- behavior differences are so important they should be explicit at the call site

### Where you will see it in real systems

- exporting reports: PDF vs CSV vs Excel
- rendering report sections: header, summary, table, chart
- calculating policies: risk score depends on project type

### How it works (mental model)

You code against the **abstraction** (base class or interface).

The runtime chooses the correct implementation based on the object instance (dynamic dispatch).

### Common pitfalls

- using polymorphism but still switching on type (defeats the purpose)
- too much magic: behavior becomes hard to trace
- mixing responsibilities: one method does too many unrelated things

---

## Part 2: Implementing Polymorphism (Practice - 40%)

### Complete Polymorphic System

```csharp
// Base class with virtual method
public class Project
{
    public int ProjectId { get; private set; }
    public string ProjectName { get; set; }
    public decimal BudgetedHours { get; set; }
    public decimal SpentHours { get; private set; }
    
    public Project(int id, string name, decimal budget)
    {
        ProjectId = id;
        ProjectName = name;
        BudgetedHours = budget;
        SpentHours = 0;
    }
    
    public void LogHours(decimal hours)
    {
        if (hours < 0)
            throw new ArgumentException("Hours cannot be negative");
        SpentHours += hours;
    }
    
    public virtual decimal CalculateCost(decimal hourlyRate)
    {
        return SpentHours * hourlyRate;
    }
}

// Derived classes with overridden methods
public class CriticalProject : Project
{
    public decimal PremiumMultiplier { get; set; } = 1.5m;
    
    public CriticalProject(int id, string name, decimal budget) 
        : base(id, name, budget) { }
    
    public override decimal CalculateCost(decimal hourlyRate)
    {
        return SpentHours * hourlyRate * PremiumMultiplier;
    }
}

public class ResearchProject : Project
{
    public decimal ResearchDiscount { get; set; } = 0.75m;
    
    public ResearchProject(int id, string name, decimal budget) 
        : base(id, name, budget) { }
    
    public override decimal CalculateCost(decimal hourlyRate)
    {
        return SpentHours * hourlyRate * ResearchDiscount;
    }
}

public class FixedPriceProject : Project
{
    public decimal FixedPrice { get; set; }
    
    public FixedPriceProject(int id, string name, decimal budget) 
        : base(id, name, budget) { }
    
    public override decimal CalculateCost(decimal hourlyRate)
    {
        return FixedPrice;
    }
}
```

### Using Polymorphism

```csharp
// Create mixed collection
List<Project> projects = new List<Project>
{
    new Project(1, "Standard Work", 200),
    new CriticalProject(2, "Emergency Fix", 100),
    new ResearchProject(3, "R&D", 150),
    new FixedPriceProject(4, "Fixed Price", 100) { FixedPrice = 5000 }
};

// Log hours on all projects
foreach (Project project in projects)
{
    project.LogHours(10);
}

// Calculate total cost - polymorphism in action
decimal hourlyRate = 50;
decimal totalCost = 0;

foreach (Project project in projects)
{
    decimal projectCost = project.CalculateCost(hourlyRate);
    totalCost += projectCost;
    Console.WriteLine($"{project.ProjectName}: {projectCost}");
}

Console.WriteLine($"Total: {totalCost}");

// Output:
// Standard Work: 500
// Emergency Fix: 750
// R&D: 375
// Fixed Price: 5000
// Total: 6625
```

### Polymorphic Methods

```csharp
public class ProjectManager
{
    private List<Project> projects = new List<Project>();
    
    public void AddProject(Project project)
    {
        projects.Add(project);
    }
    
    // Works with any Project type
    public decimal CalculateTotalCost(decimal hourlyRate)
    {
        decimal total = 0;
        foreach (Project project in projects)
        {
            total += project.CalculateCost(hourlyRate);
        }
        return total;
    }
    
    // Works with any Project type
    public void LogHoursToProject(int projectId, decimal hours)
    {
        Project project = projects.Find(p => p.ProjectId == projectId);
        if (project != null)
        {
            project.LogHours(hours);
        }
    }
    
    // Create projects polymorphically
    public Project CreateProject(string type, int id, string name, decimal budget)
    {
        switch (type.ToLower())
        {
            case "critical":
                return new CriticalProject(id, name, budget);
            case "research":
                return new ResearchProject(id, name, budget);
            case "fixed":
                return new FixedPriceProject(id, name, budget);
            default:
                return new Project(id, name, budget);
        }
    }
}

// Usage
ProjectManager manager = new ProjectManager();
manager.AddProject(manager.CreateProject("standard", 1, "Work", 200));
manager.AddProject(manager.CreateProject("critical", 2, "Emergency", 100));
manager.AddProject(manager.CreateProject("research", 3, "R&D", 150));

manager.LogHoursToProject(1, 10);
manager.LogHoursToProject(2, 10);
manager.LogHoursToProject(3, 10);

decimal total = manager.CalculateTotalCost(50);
Console.WriteLine($"Total cost: {total}");
```

### Real Project Connection

In the Engineering Project Manager:

1. **Project polymorphism**: Different project types with different cost calculations
2. **Employee polymorphism** (future): Different employee types with different rates
3. **Uniform processing**: Process any type uniformly through polymorphic methods
4. **Extensibility**: Add new types without changing existing code

---

## Key Takeaways

1. **Polymorphism enables flexible code**: Same code works with different types
2. **Dynamic polymorphism uses virtual methods**: Actual type determines behavior
3. **Polymorphic collections**: Store and process mixed types uniformly
4. **Open/Closed Principle**: Extend with new types without modifying existing code
5. **Liskov Substitution Principle**: Derived classes are substitutable for base classes
6. **Polymorphism reduces coupling**: Code depends on base class, not concrete types

---

## Next Steps

In the next lesson, you'll learn about **Abstraction and Interfaces**—how to define contracts that multiple classes can implement.
