# Lesson 4: Putting It Together - Building a Hierarchy for the Project Manager

## Learning Objectives

After completing this lesson, you will understand:

- How to design a complete inheritance hierarchy
- How to use polymorphism to handle different project types
- How to use interfaces to define contracts
- How to apply SOLID principles in practice
- How to refactor existing code to use inheritance and polymorphism
- Best practices for designing OOP systems

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

**Composition** means building behavior by combining objects.

Instead of saying:

> “A Project IS a SpecialProject”

you say:

> “A Project HAS a Policy / Strategy / Dependency”

### Why it matters

Composition is often the most scalable way to extend behavior, because you can combine features without exploding the number of classes.

If you have 3 features:
- risk policy
- reporting policy
- approval policy

Inheritance tends to create many combinations. Composition keeps it modular.

### When to use it (and when not to)

Use composition when:

- behavior can be swapped (strategies/policies)
- you want smaller classes with single responsibilities
- you expect combinations of features

Avoid composition when:

- the domain has a clear, stable “is-a” hierarchy and composition would be awkward
- you end up with too many tiny objects for no reason

### Where you will see it in real systems

- Strategy pattern (exporters, validators, calculators)
- Dependency injection (services injected into UI)
- Pluggable components (protocol handlers, parsers)

### How it works (mental model)

Composition delegates work to dependencies.
Your class becomes an orchestrator, not a monolith.

### Common pitfalls

- passing dependencies everywhere without structure
- over-engineering (too many abstractions, not enough value)

---

## Part 2: Complete Implementation (Practice - 40%)

### Base Classes

```csharp
// Abstract base for all entities
public abstract class Entity
{
    public int EntityId { get; private set; }
    public DateTime CreatedDate { get; private set; }
    public string Name { get; set; }
    
    protected Entity(int id, string name)
    {
        EntityId = id;
        Name = name;
        CreatedDate = DateTime.Now;
    }
}

// Abstract Project class
public abstract class Project : Entity, IReportable, ICostable, ITimeable
{
    public decimal BudgetedHours { get; set; }
    public decimal SpentHours { get; private set; }
    public string Status { get; set; }
    
    protected Project(int id, string name, decimal budget) 
        : base(id, name)
    {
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
    
    public abstract decimal CalculateCost(decimal hourlyRate);
    
    public virtual string GetReport()
    {
        return $"{Name}\n" +
               $"Budget: {BudgetedHours} hours\n" +
               $"Spent: {SpentHours} hours\n" +
               $"Remaining: {GetRemainingHours()} hours\n" +
               $"Status: {Status}";
    }
    
    public decimal GetRemainingHours()
    {
        return BudgetedHours - SpentHours;
    }
    
    public bool IsOverBudget()
    {
        return SpentHours > BudgetedHours;
    }
}

// Abstract Employee class
public abstract class Employee : Entity, IReportable, ICostable
{
    public decimal HourlyRate { get; set; }
    public List<int> AssignedProjectIds { get; private set; }
    
    protected Employee(int id, string name, decimal rate) 
        : base(id, name)
    {
        HourlyRate = rate;
        AssignedProjectIds = new List<int>();
    }
    
    public abstract decimal CalculateCost(decimal hoursWorked);
    
    public virtual string GetReport()
    {
        return $"{Name}\n" +
               $"Hourly Rate: {HourlyRate}\n" +
               $"Assigned Projects: {AssignedProjectIds.Count}";
    }
    
    public void AssignToProject(int projectId)
    {
        if (!AssignedProjectIds.Contains(projectId))
            AssignedProjectIds.Add(projectId);
    }
}
```

### Concrete Project Types

```csharp
public class StandardProject : Project
{
    public StandardProject(int id, string name, decimal budget) 
        : base(id, name, budget) { }
    
    public override decimal CalculateCost(decimal hourlyRate)
    {
        return SpentHours * hourlyRate;
    }
}

public class CriticalProject : Project
{
    public decimal PremiumMultiplier { get; set; } = 1.5m;
    
    public CriticalProject(int id, string name, decimal budget) 
        : base(id, name, budget) { }
    
    public override decimal CalculateCost(decimal hourlyRate)
    {
        return SpentHours * hourlyRate * PremiumMultiplier;
    }
    
    public override string GetReport()
    {
        return "*** CRITICAL PROJECT ***\n" + base.GetReport();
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
```

### Concrete Employee Types

```csharp
public class Engineer : Employee
{
    public Engineer(int id, string name, decimal rate) 
        : base(id, name, rate) { }
    
    public override decimal CalculateCost(decimal hoursWorked)
    {
        return hoursWorked * HourlyRate;
    }
}

public class Technician : Employee
{
    public Technician(int id, string name, decimal rate) 
        : base(id, name, rate) { }
    
    public override decimal CalculateCost(decimal hoursWorked)
    {
        return hoursWorked * HourlyRate * 0.8m;  // Technicians cost less
    }
}

public class Manager : Employee
{
    public Manager(int id, string name, decimal rate) 
        : base(id, name, rate) { }
    
    public override decimal CalculateCost(decimal hoursWorked)
    {
        return hoursWorked * HourlyRate * 1.3m;  // Managers cost more
    }
}
```

### Time Entry

```csharp
public class TimeEntry : Entity
{
    public int EmployeeId { get; set; }
    public int ProjectId { get; set; }
    public decimal Hours { get; set; }
    public DateTime EntryDate { get; set; }
    
    public TimeEntry(int id, int employeeId, int projectId, decimal hours) 
        : base(id, $"Time Entry {id}")
    {
        EmployeeId = employeeId;
        ProjectId = projectId;
        Hours = hours;
        EntryDate = DateTime.Now;
    }
}
```

### Project Manager System

```csharp
public class ProjectManager
{
    private List<Project> projects = new List<Project>();
    private List<Employee> employees = new List<Employee>();
    private List<TimeEntry> timeEntries = new List<TimeEntry>();
    private int nextId = 1;
    
    public void AddProject(Project project)
    {
        projects.Add(project);
    }
    
    public void AddEmployee(Employee employee)
    {
        employees.Add(employee);
    }
    
    public void LogTime(int employeeId, int projectId, decimal hours)
    {
        Project project = projects.Find(p => p.EntityId == projectId);
        if (project != null)
        {
            project.LogHours(hours);
            timeEntries.Add(new TimeEntry(nextId++, employeeId, projectId, hours));
        }
    }
    
    public decimal CalculateTotalCost(decimal hourlyRate)
    {
        decimal total = 0;
        foreach (Project project in projects)
        {
            total += project.CalculateCost(hourlyRate);
        }
        return total;
    }
    
    public void PrintAllReports()
    {
        Console.WriteLine("=== PROJECT REPORTS ===");
        foreach (Project project in projects)
        {
            Console.WriteLine(project.GetReport());
            Console.WriteLine("---");
        }
        
        Console.WriteLine("\n=== EMPLOYEE REPORTS ===");
        foreach (Employee employee in employees)
        {
            Console.WriteLine(employee.GetReport());
            Console.WriteLine("---");
        }
    }
    
    public List<Project> GetProjectsByStatus(string status)
    {
        return projects.FindAll(p => p.Status == status);
    }
    
    public decimal GetProjectCost(int projectId, decimal hourlyRate)
    {
        Project project = projects.Find(p => p.EntityId == projectId);
        return project?.CalculateCost(hourlyRate) ?? 0;
    }
}
```

### Usage Example

```csharp
// Create system
ProjectManager manager = new ProjectManager();

// Add projects
manager.AddProject(new StandardProject(1, "Standard Work", 200));
manager.AddProject(new CriticalProject(2, "Emergency Fix", 100));
manager.AddProject(new ResearchProject(3, "R&D", 150));

// Add employees
manager.AddEmployee(new Engineer(1, "Alice", 75));
manager.AddEmployee(new Technician(2, "Bob", 50));
manager.AddEmployee(new Manager(3, "Charlie", 100));

// Log time
manager.LogTime(1, 1, 10);  // Alice logs 10 hours on project 1
manager.LogTime(2, 2, 5);   // Bob logs 5 hours on project 2
manager.LogTime(3, 3, 8);   // Charlie logs 8 hours on project 3

// Get reports
manager.PrintAllReports();

// Calculate costs
decimal totalCost = manager.CalculateTotalCost(50);
Console.WriteLine($"Total Cost: {totalCost}");

// Find projects
List<Project> inProgress = manager.GetProjectsByStatus("In Progress");
Console.WriteLine($"Projects in progress: {inProgress.Count}");
```

---

## Key Takeaways

1. **Design hierarchies carefully**: Think about IS-A relationships
2. **Use abstraction**: Abstract classes and interfaces for contracts
3. **Apply SOLID principles**: Single responsibility, open/closed, etc.
4. **Polymorphism enables flexibility**: Add new types without changing code
5. **Composition for behavior**: Use HAS-A relationships when appropriate
6. **Extensibility**: Design for future changes

---

## Module 2 Complete!

You've now mastered:
- Inheritance and code reuse
- Polymorphism and flexible design
- Abstraction and interfaces
- Complete system design

In Module 3, you'll learn about **Collections, LINQ, Async/Await, and Exception Handling**—the tools for building robust, scalable applications.
