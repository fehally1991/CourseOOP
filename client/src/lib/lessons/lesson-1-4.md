# Lesson 4: Protecting Your Data - Encapsulation

## Learning Objectives

After completing this lesson, you will understand:

- Why encapsulation is essential for building maintainable code
- Access modifiers and their purpose (public, private, protected, internal)
- How to use properties to control access to fields
- How to validate data in properties
- How to enforce business rules through encapsulation
- The relationship between encapsulation and object invariants

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

**Encapsulation** means controlling how data can be read and changed.

In C#, this is done using access modifiers (`private`, `public`), properties, and methods that enforce rules.

### Why it matters

Because uncontrolled writes create invalid states.

If any part of your code can set any property to any value, you will eventually create:
- impossible states
- hidden bugs
- features that break other features

### When to use it (and when not to)

Use encapsulation when:
- some values must always be valid
- changes must trigger side effects (recalculate, log, notify)
- state transitions have rules

Avoid exposing public setters for critical state without validation.

### Where you will see it in real systems

Real examples:
- status transitions (New → In Progress → Complete)
- budgets cannot be negative
- estimated hours must be within a range

### How it works (mental model)

Keep fields private, expose behavior through methods.

A good design makes invalid states impossible, not just “unlikely”.

### The Problem: Unprotected Data

Imagine a Project class with public fields:

```csharp
public class Project
{
    public string ProjectName;
    public decimal BudgetedHours;
    public decimal SpentHours;
}

// Anywhere in the code, anyone can do this:
Project project = new Project();
project.ProjectName = "";  // Empty name - bad!
project.BudgetedHours = -100;  // Negative budget - bad!
project.SpentHours = 1000;  // More than budgeted - bad!

// Now the object is in an invalid state
// Other code might break because it assumes valid data
```

This violates the principle of **data protection**. The object can't guarantee its own validity.

### What is Encapsulation?

**Encapsulation** means:

1. **Hide internal details**: Don't expose raw data
2. **Provide controlled access**: Use properties and methods
3. **Enforce rules**: Validate before allowing changes
4. **Maintain invariants**: Guarantee the object is always in a valid state

An **object invariant** is a condition that must always be true:

- A Project's BudgetedHours must be ≥ 0
- A Project's SpentHours must be ≥ 0
- A Project's SpentHours must be ≤ BudgetedHours (ideally)

Encapsulation ensures these invariants are maintained.

### Access Modifiers

C# provides access modifiers to control visibility:

| Modifier | Visibility | Use Case |
|----------|------------|----------|
| `public` | Anywhere | Public interface of the class |
| `private` | Only within this class | Internal implementation details |
| `protected` | This class + derived classes | For inheritance (later) |
| `internal` | Same assembly | For organization within your project |

**Good practice**: Make fields private, expose properties public.

```csharp
public class Project
{
    private string projectName;  // Private - hidden
    private decimal budgetedHours;  // Private - hidden
    
    public string ProjectName  // Public - controlled access
    {
        get { return projectName; }
        set 
        { 
            if (!string.IsNullOrWhiteSpace(value))
                projectName = value;
        }
    }
    
    public decimal BudgetedHours  // Public - controlled access
    {
        get { return budgetedHours; }
        set 
        { 
            if (value >= 0)
                budgetedHours = value;
        }
    }
}
```

### Properties: The Gateway to Data

Properties allow you to:

1. **Validate input**: Reject invalid values
2. **Compute values**: Calculate on the fly
3. **Trigger actions**: Do something when data changes
4. **Change implementation**: Modify how data is stored without changing the interface

```csharp
private decimal budgetedHours;

public decimal BudgetedHours
{
    get 
    { 
        return budgetedHours; 
    }
    set 
    { 
        if (value < 0)
            throw new ArgumentException("Budget cannot be negative");
        budgetedHours = value;
    }
}

// Usage
project.BudgetedHours = 200;  // OK
project.BudgetedHours = -100;  // Throws exception - invalid!
```

### Read-Only Properties

Sometimes you want data that can't be changed after initialization:

```csharp
public class Project
{
    public int ProjectId { get; private set; }  // Can only be set internally
    public DateTime CreatedDate { get; private set; }
    public string ProjectName { get; set; }
    
    public Project(int id, string name)
    {
        ProjectId = id;  // Set in constructor
        CreatedDate = DateTime.Now;  // Set in constructor
        ProjectName = name;
    }
}

// Usage
Project project = new Project(1, "Substation Z");
project.ProjectName = "New Name";  // OK
project.ProjectId = 2;  // ERROR - can't set, it's private
```

### Enforcing Business Rules

Encapsulation lets you enforce complex business rules:

```csharp
public class Project
{
    private decimal spentHours;
    private decimal budgetedHours;
    
    public decimal SpentHours
    {
        get { return spentHours; }
        private set { spentHours = value; }  // Only internal code can set
    }
    
    public decimal BudgetedHours
    {
        get { return budgetedHours; }
        set 
        { 
            if (value < spentHours)
                throw new InvalidOperationException(
                    "Cannot reduce budget below hours already spent");
            budgetedHours = value;
        }
    }
    
    public void LogHours(decimal hours)
    {
        if (hours < 0)
            throw new ArgumentException("Hours cannot be negative");
        
        if (spentHours + hours > budgetedHours)
            throw new InvalidOperationException(
                "Cannot log hours - would exceed budget");
        
        spentHours += hours;
    }
}
```

Now the Project object guarantees:
- Budget is never negative
- Spent hours is never negative
- Spent hours never exceeds budget
- Hours are only logged through the LogHours method

### Why Encapsulation Matters

Without encapsulation:

```csharp
// Bad - no protection
Project project = new Project();
project.BudgetedHours = 200;
project.SpentHours = 500;  // Invalid state!

// Now code that uses this project is confused
if (project.SpentHours > project.BudgetedHours)
    // This might not work as expected
```

With encapsulation:

```csharp
// Good - protected
Project project = new Project();
project.BudgetedHours = 200;
project.LogHours(500);  // Throws exception - can't log more than budget

// The object maintains its own validity
// Other code can rely on the object being in a valid state
```

### Encapsulation and Maintenance

Encapsulation makes code easier to maintain:

```csharp
// If you need to change how BudgetedHours is stored,
// you only change the property - users of the class don't change

// Before: stored as decimal
private decimal budgetedHours;
public decimal BudgetedHours { get; set; }

// After: stored as hours + minutes, computed as total
private int budgetedHours;
private int budgetedMinutes;
public decimal BudgetedHours
{
    get { return budgetedHours + (budgetedMinutes / 60m); }
    set { /* compute hours and minutes */ }
}

// Code using the property doesn't change!
project.BudgetedHours = 200;  // Still works the same way
```

---

## Part 2: Implementing Encapsulation (Practice - 40%)

### Complete Project Class with Encapsulation

```csharp
public class Project
{
    // Private fields - hidden from outside
    private int projectId;
    private string projectName;
    private decimal budgetedHours;
    private decimal spentHours;
    private string status;
    private DateTime createdDate;
    
    // Public properties - controlled access
    public int ProjectId
    {
        get { return projectId; }
        private set { projectId = value; }  // Only settable internally
    }
    
    public string ProjectName
    {
        get { return projectName; }
        set 
        { 
            if (string.IsNullOrWhiteSpace(value))
                throw new ArgumentException("Project name cannot be empty");
            projectName = value;
        }
    }
    
    public decimal BudgetedHours
    {
        get { return budgetedHours; }
        set 
        { 
            if (value < 0)
                throw new ArgumentException("Budget cannot be negative");
            if (value < spentHours)
                throw new InvalidOperationException(
                    "Cannot reduce budget below hours already spent");
            budgetedHours = value;
        }
    }
    
    public decimal SpentHours
    {
        get { return spentHours; }
        private set { spentHours = value; }  // Only LogHours can modify
    }
    
    public string Status
    {
        get { return status; }
        set 
        { 
            string[] validStatuses = { "Planning", "In Progress", "On Hold", "Completed" };
            if (Array.IndexOf(validStatuses, value) == -1)
                throw new ArgumentException("Invalid status");
            status = value;
        }
    }
    
    public DateTime CreatedDate
    {
        get { return createdDate; }
        private set { createdDate = value; }  // Set only in constructor
    }
    
    // Constructor
    public Project(int id, string name, decimal budget)
    {
        ProjectId = id;
        ProjectName = name;
        BudgetedHours = budget;
        Status = "Planning";
        CreatedDate = DateTime.Now;
        SpentHours = 0;
    }
    
    // Methods
    public decimal GetRemainingHours()
    {
        return BudgetedHours - SpentHours;
    }
    
    public decimal GetPercentageComplete()
    {
        if (BudgetedHours == 0) return 0;
        return (SpentHours / BudgetedHours) * 100;
    }
    
    public bool IsOverBudget()
    {
        return SpentHours > BudgetedHours;
    }
    
    public void LogHours(decimal hours)
    {
        if (hours < 0)
            throw new ArgumentException("Hours cannot be negative");
        
        if (SpentHours + hours > BudgetedHours)
            throw new InvalidOperationException(
                $"Cannot log {hours} hours - would exceed budget. " +
                $"Remaining budget: {GetRemainingHours()} hours");
        
        spentHours += hours;  // Direct assignment since it's private
    }
}
```

### Using the Encapsulated Class

```csharp
// Create a project
Project project = new Project(1, "Substation Z", 200);

// Use properties - validation happens automatically
project.ProjectName = "Substation Z Upgrade";  // OK
project.ProjectName = "";  // Throws exception

project.BudgetedHours = 250;  // OK
project.BudgetedHours = -100;  // Throws exception

// Use methods - business logic is enforced
project.LogHours(50);  // OK
project.LogHours(200);  // Throws exception - would exceed budget

// Read-only properties
Console.WriteLine(project.ProjectId);  // OK
// project.ProjectId = 2;  // ERROR - can't set

// The object maintains its own validity
Console.WriteLine($"Remaining: {project.GetRemainingHours()} hours");
```

### Real Project Connection

In the Engineering Project Manager:

1. **Project class**: Protects budget and status
2. **Employee class**: Protects hourly rate and availability
3. **TimeEntry class**: Protects hours and date
4. **Validation**: All business rules enforced through properties and methods

Users of these classes can trust that:
- Data is always valid
- Business rules are enforced
- Objects maintain their own consistency

---

## Key Takeaways

1. **Encapsulation protects data**: Hide internal details, provide controlled access
2. **Properties enforce rules**: Validate before allowing changes
3. **Object invariants are guaranteed**: The object is always in a valid state
4. **Access modifiers control visibility**: private for implementation, public for interface
5. **Encapsulation enables maintenance**: Change implementation without affecting users
6. **Methods enforce business logic**: Complex operations are controlled

---

## Next Steps

You've now completed Module 1! You understand:
- The fundamentals of OOP
- How to build WinForms applications
- How to design classes
- How to protect data through encapsulation

In Module 2, you'll learn about **Inheritance, Polymorphism, and Abstraction**—the advanced OOP techniques that let you build flexible, scalable systems.
