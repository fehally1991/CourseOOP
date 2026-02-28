# Lesson 3: Abstraction and Interfaces - Building Contracts

## Learning Objectives

After completing this lesson, you will understand:

- What abstraction means in OOP
- Abstract classes and their purpose
- Interfaces as contracts for behavior
- How to design interfaces that are cohesive and focused
- The Interface Segregation Principle
- How to apply interfaces in the Project Manager system

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

**Abstraction** means defining *what* a thing must do without committing to *how* it does it.

In C#, abstraction is usually expressed through:

- **interfaces** (`IProjectRepository`)
- **abstract classes** (a base with shared code + abstract members)

### Why it matters

Abstraction is what makes your system replaceable and testable.

In engineering terms: you don’t want the whole plant to depend on one vendor’s proprietary connector. You define a protocol/contract so you can swap parts.

### When to use it (and when not to)

Use abstraction when:

- you expect multiple implementations (SQLite now, SQL Server later)
- you want to test business rules without a database
- you want UI code that does not know storage details

Avoid abstraction when:

- you only have one implementation and change is very unlikely
- you create interfaces “just because” (it adds overhead)

### Where you will see it in real systems

- repositories (DB boundary)
- clock/time providers (time boundary)
- file storage (filesystem vs cloud)
- API clients (real API vs fake test API)

### How it works (mental model)

The interface is a promise:
- callers depend on the promise
- implementers satisfy the promise

If you keep interfaces small and stable, your system stays flexible.

### Common pitfalls

- “fat interfaces” that leak too much detail
- creating abstractions too early (before understanding the real needs)

---

## Part 2: Implementing Abstraction (Practice - 40%)

### Abstract Project Class

```csharp
public abstract class Project
{
    public int ProjectId { get; private set; }
    public string ProjectName { get; set; }
    public decimal BudgetedHours { get; set; }
    public decimal SpentHours { get; private set; }
    
    protected Project(int id, string name, decimal budget)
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
    
    // Abstract - derived classes must implement
    public abstract decimal CalculateCost(decimal hourlyRate);
    
    // Concrete method
    public decimal GetRemainingHours()
    {
        return BudgetedHours - SpentHours;
    }
}
```

### Interfaces for the System

```csharp
public interface IReportable
{
    string GetReport();
}

public interface ICostable
{
    decimal CalculateCost(decimal hourlyRate);
}

public interface ITimeable
{
    void LogHours(decimal hours);
    decimal GetSpentHours();
}

public interface IBudgetable
{
    decimal GetBudgetedHours();
    decimal GetRemainingHours();
    bool IsOverBudget();
}
```

### Concrete Project Classes

```csharp
public class StandardProject : Project, IReportable
{
    public StandardProject(int id, string name, decimal budget) 
        : base(id, name, budget) { }
    
    public override decimal CalculateCost(decimal hourlyRate)
    {
        return SpentHours * hourlyRate;
    }
    
    public string GetReport()
    {
        return $"Standard Project: {ProjectName}\n" +
               $"Budget: {BudgetedHours} hours\n" +
               $"Spent: {SpentHours} hours\n" +
               $"Cost: {CalculateCost(50)}";
    }
}

public class CriticalProject : Project, IReportable
{
    public decimal PremiumMultiplier { get; set; } = 1.5m;
    
    public CriticalProject(int id, string name, decimal budget) 
        : base(id, name, budget) { }
    
    public override decimal CalculateCost(decimal hourlyRate)
    {
        return SpentHours * hourlyRate * PremiumMultiplier;
    }
    
    public string GetReport()
    {
        return $"CRITICAL Project: {ProjectName}\n" +
               $"Budget: {BudgetedHours} hours\n" +
               $"Spent: {SpentHours} hours\n" +
               $"Cost: {CalculateCost(50)} (Premium Rate)";
    }
}
```

### Using Interfaces

```csharp
// Create projects
List<Project> projects = new List<Project>
{
    new StandardProject(1, "Standard Work", 200),
    new CriticalProject(2, "Emergency Fix", 100)
};

// Log hours on all
foreach (Project project in projects)
{
    project.LogHours(10);
}

// Generate reports using interface
List<IReportable> reportables = new List<IReportable>
{
    (IReportable)projects[0],
    (IReportable)projects[1]
};

foreach (IReportable item in reportables)
{
    Console.WriteLine(item.GetReport());
    Console.WriteLine("---");
}
```

### Real Project Connection

In the Engineering Project Manager:

1. **Abstract Project class**: Common code for all project types
2. **IReportable interface**: Projects, employees, time entries can generate reports
3. **ICostable interface**: Projects and employees can calculate costs
4. **ITimeable interface**: Projects and employees track time
5. **Polymorphic processing**: Process any IReportable or ICostable uniformly

---

## Key Takeaways

1. **Abstraction hides complexity**: Show only what's necessary
2. **Abstract classes share code**: Derived classes inherit and extend
3. **Interfaces define contracts**: Classes promise to implement methods
4. **Multiple interfaces**: Classes can implement many interfaces
5. **Interface Segregation**: Make interfaces small and focused
6. **Polymorphism with interfaces**: Treat different types uniformly

---

## Next Steps

In the next lesson, you'll put it all together—designing a complete hierarchy for the Project Manager system using inheritance, polymorphism, and abstraction.
