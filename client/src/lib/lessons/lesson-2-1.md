# Lesson 1: Understanding Inheritance - Code Reuse Through Hierarchy

## Learning Objectives

After completing this lesson, you will understand:

- What inheritance is and why it's useful for code reuse
- Base classes and derived classes
- Method overriding and virtual methods
- The Liskov Substitution Principle
- When to use inheritance and when to avoid it
- How to design inheritance hierarchies for the Project Manager system

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

**Inheritance** is a way to create a new class based on an existing class.

- The **base class** defines shared data/behavior.
- The **derived class** reuses that behavior and can extend or override it.
- The relationship must be: **Derived IS a Base**.

In engineering terms: inheritance is not “copying a panel and adding wires”. It is defining a **standard** and then creating a **specialized variant** that still obeys the same interface.

### Why it matters

In real applications you will have multiple entities that share rules and structure:

- “All projects have an Id, Name, Status and Budget”
- “Some projects have additional rules (critical sites, regulatory reporting, audit requirements)”

Inheritance can reduce duplication *when the shared part is truly shared*.

### When to use it (and when not to)

Use inheritance when:

- the IS-a relationship is real and stable
- derived types can be used wherever the base type is expected
- you need **polymorphism** (same call, different behavior)

Avoid inheritance when:

- you only want code reuse (composition is safer)
- you end up with deep hierarchies (“BaseBaseBaseProject”)
- derived classes override too much (it becomes unpredictable)

**Rule of thumb:** prefer **composition** for behavior, and use inheritance mostly for a small, meaningful taxonomy.

### Where you will see it in real systems

- different “Device” types that share core connectivity
- different “ReportSection” types that share a common render contract
- different “Project” flavors that share core properties but differ in policies

### How it works (mental model)

The base class is a contract. The derived class must remain compatible.

If you can’t safely pass the derived class into code expecting the base class, the design is wrong.

### Common pitfalls

- **God base class**: everyone inherits from a huge base class to “get utilities”
- **Fragile overrides**: derived classes change base behavior in surprising ways
- **Tight coupling**: one change in base breaks many derived classes

---

## Part 2: Implementing Inheritance (Practice - 40%)

### Base Project Class

```csharp
public class Project
{
    public int ProjectId { get; private set; }
    public string ProjectName { get; set; }
    public decimal BudgetedHours { get; set; }
    public decimal SpentHours { get; private set; }
    public string Status { get; set; }
    
    public Project(int id, string name, decimal budget)
    {
        ProjectId = id;
        ProjectName = name;
        BudgetedHours = budget;
        Status = "Planning";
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
    
    public decimal GetRemainingHours()
    {
        return BudgetedHours - SpentHours;
    }
}
```

### Derived Classes

```csharp
public class CriticalProject : Project
{
    public decimal PremiumMultiplier { get; set; } = 1.5m;
    
    public CriticalProject(int id, string name, decimal budget) 
        : base(id, name, budget)
    {
        // base() calls the base class constructor
    }
    
    public override decimal CalculateCost(decimal hourlyRate)
    {
        return SpentHours * hourlyRate * PremiumMultiplier;
    }
}

public class ResearchProject : Project
{
    public decimal ResearchDiscount { get; set; } = 0.75m;
    
    public ResearchProject(int id, string name, decimal budget) 
        : base(id, name, budget)
    {
    }
    
    public override decimal CalculateCost(decimal hourlyRate)
    {
        return SpentHours * hourlyRate * ResearchDiscount;
    }
}
```

### Using the Hierarchy

```csharp
// Create different project types
Project standard = new Project(1, "Standard Work", 200);
Project critical = new CriticalProject(2, "Emergency Fix", 100);
Project research = new ResearchProject(3, "R&D", 150);

// Log hours on each
standard.LogHours(50);
critical.LogHours(50);
research.LogHours(50);

// Calculate costs - different for each type
decimal standardCost = standard.CalculateCost(50);  // 50 * 50 = 2500
decimal criticalCost = critical.CalculateCost(50);  // 50 * 50 * 1.5 = 3750
decimal researchCost = research.CalculateCost(50);  // 50 * 50 * 0.75 = 1875

// Process any project type the same way
List<Project> projects = new List<Project> { standard, critical, research };
foreach (Project project in projects)
{
    Console.WriteLine($"{project.ProjectName}: {project.CalculateCost(50)}");
}
```

### Real Project Connection

In the Engineering Project Manager:

1. **Project hierarchy**: Different project types with different cost calculations
2. **Employee hierarchy** (future): Different employee types with different rates
3. **Polymorphic processing**: Process any project/employee type uniformly

---

## Key Takeaways

1. **Inheritance enables code reuse**: Common code goes in the base class
2. **Derived classes extend base classes**: Add or override behavior
3. **Virtual methods allow overriding**: Different types have different implementations
4. **Liskov Substitution Principle**: Derived classes must be substitutable
5. **IS-A relationships**: Only use inheritance when it makes sense
6. **Encapsulation still applies**: Private members remain hidden

---

## Next Steps

In the next lesson, you'll learn about **Polymorphism**—how to write code that works with any type in an inheritance hierarchy.
