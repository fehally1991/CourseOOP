# Lesson 3: Modeling Your World - Classes and Objects

## Learning Objectives

After completing this lesson, you will understand:

- How to design classes that model real-world entities
- The difference between properties and fields
- How to create properties with getters and setters
- How to write methods that operate on object state
- How to create constructors to initialize objects
- How to work with collections of objects

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

A **class** is a custom type that represents a real concept. An **object** is a created instance of that class.

Properties describe state. Methods describe behavior.

### Why it matters

Because modeling the world is the first step to building a reliable system.

If your model is wrong, the code becomes a fight:
- every new feature becomes a patch
- validation becomes scattered
- bugs become “normal”

### When to use it (and when not to)

Create a class when you can answer:
- What does this thing represent?
- What data must always exist together?
- What actions are meaningful for it?

Avoid classes that are just “bags of unrelated fields”.

### Where you will see it in real systems

Your Project Manager domain:
- Project
- Customer/Site
- Engineer
- Status transitions

Later: devices, events, reports.

### How it works (mental model)

Start with nouns (things) → define properties → define behaviors.

Then enforce rules by placing validation in the right place (constructor, methods, setters).

### Designing Classes: Modeling Reality

When you design a class, you're creating a blueprint for objects that represent real-world things. The key is to think about:

1. **What data does this thing have?** (Properties)
2. **What can this thing do?** (Methods)
3. **What rules govern this thing?** (Validation, constraints)

For a Project:

**Data**: Name, budget, status, start date, end date, assigned employees
**Actions**: Calculate remaining budget, check if over budget, log hours, get total hours spent
**Rules**: Budget must be positive, status must be valid, can't have negative hours

### Properties vs. Fields

A **field** is raw data storage:

```csharp
public class Project
{
    public string projectName;  // Field - direct access
}

// Anyone can set it to anything
project.projectName = "";  // Empty name - bad!
project.projectName = null;  // Null - bad!
```

A **property** is controlled access to data:

```csharp
public class Project
{
    private string projectName;  // Field - private
    
    public string ProjectName    // Property - public
    {
        get { return projectName; }
        set 
        { 
            if (!string.IsNullOrWhiteSpace(value))
                projectName = value;
        }
    }
}

// Now validation happens automatically
project.ProjectName = "";  // Validation prevents this
project.ProjectName = "Substation Z";  // OK
```

Properties allow you to:
- Validate data before storing it
- Compute values on the fly
- Change implementation without changing the interface
- Add logging or notifications

### Auto-Properties: Simplified Properties

For simple properties without validation, C# offers auto-properties:

```csharp
public class Project
{
    // Auto-property - compiler generates the field and getter/setter
    public string ProjectName { get; set; }
    public decimal BudgetedHours { get; set; }
    public string Status { get; set; }
}

// Use like a field, but it's actually a property
project.ProjectName = "Substation Z";
string name = project.ProjectName;
```

### Methods: Behavior

Methods are functions that operate on an object's state:

```csharp
public class Project
{
    public decimal BudgetedHours { get; set; }
    public decimal SpentHours { get; set; }
    
    // Method that uses the object's state
    public decimal GetRemainingHours()
    {
        return BudgetedHours - SpentHours;
    }
    
    // Method that modifies the object's state
    public void LogHours(decimal hours)
    {
        SpentHours += hours;
    }
    
    // Method that checks the object's state
    public bool IsOverBudget()
    {
        return SpentHours > BudgetedHours;
    }
}
```

Methods encapsulate logic related to the object. The Project object "knows" how to calculate remaining hours, log time, and check budget status.

### Constructors: Initialization

A **constructor** is a special method that runs when you create an object. It initializes the object's state:

```csharp
public class Project
{
    public string ProjectName { get; set; }
    public decimal BudgetedHours { get; set; }
    public string Status { get; set; }
    public decimal SpentHours { get; private set; }
    
    // Constructor
    public Project(string name, decimal budget)
    {
        ProjectName = name;
        BudgetedHours = budget;
        Status = "Planning";
        SpentHours = 0;
    }
}

// Use the constructor
Project project = new Project("Substation Z", 200);
// Now the project is properly initialized
```

Constructors ensure objects start in a valid state. Without them, you might forget to initialize something:

```csharp
// Without constructor - easy to forget initialization
Project project = new Project();
project.ProjectName = "Substation Z";
project.BudgetedHours = 200;
// Oops, forgot to set Status and SpentHours!

// With constructor - guaranteed valid state
Project project = new Project("Substation Z", 200);
// Status and SpentHours are automatically set
```

### Object Identity and Independence

Each object is independent:

```csharp
Project project1 = new Project("Substation Z", 200);
Project project2 = new Project("Transformer Replacement", 150);

project1.SpentHours = 50;
project2.SpentHours = 30;

// Each object maintains its own state
Console.WriteLine(project1.SpentHours);  // 50
Console.WriteLine(project2.SpentHours);  // 30
```

This is **object identity**: two objects with identical data are still different objects.

### Collections: Managing Multiple Objects

In real applications, you work with many objects:

```csharp
// Create a collection to hold projects
List<Project> projects = new List<Project>();

// Add projects
projects.Add(new Project("Substation Z", 200));
projects.Add(new Project("Transformer Replacement", 150));
projects.Add(new Project("Cable Upgrade", 100));

// Iterate over projects
foreach (Project project in projects)
{
    Console.WriteLine($"{project.ProjectName}: {project.GetRemainingHours()} hours remaining");
}

// Access specific project
Project firstProject = projects[0];
firstProject.LogHours(25);
```

Collections allow you to:
- Store multiple objects
- Iterate through them
- Search for specific objects
- Modify or remove objects

---

## Part 2: Building Your Classes (Practice - 40%)

### Designing the Project Class

```csharp
public class Project
{
    // Properties
    public int ProjectId { get; set; }
    public string ProjectName { get; set; }
    public decimal BudgetedHours { get; set; }
    public decimal SpentHours { get; private set; }
    public string Status { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    
    // Constructor
    public Project(string name, decimal budget)
    {
        ProjectName = name;
        BudgetedHours = budget;
        Status = "Planning";
        SpentHours = 0;
        StartDate = DateTime.Now;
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
        
        SpentHours += hours;
    }
    
    public void ChangeStatus(string newStatus)
    {
        string[] validStatuses = { "Planning", "In Progress", "On Hold", "Completed" };
        if (Array.IndexOf(validStatuses, newStatus) == -1)
            throw new ArgumentException("Invalid status");
        
        Status = newStatus;
    }
}
```

### Using the Project Class

```csharp
// Create a project
Project project = new Project("Substation Z Upgrade", 200);

// Use properties
Console.WriteLine($"Project: {project.ProjectName}");
Console.WriteLine($"Budget: {project.BudgetedHours} hours");

// Call methods
project.LogHours(50);
Console.WriteLine($"Remaining: {project.GetRemainingHours()} hours");
Console.WriteLine($"Progress: {project.GetPercentageComplete()}%");

// Check status
if (project.IsOverBudget())
    Console.WriteLine("WARNING: Project is over budget!");

// Change status
project.ChangeStatus("In Progress");
```

### Working with Collections

```csharp
// Create a list of projects
List<Project> projects = new List<Project>();

// Add projects
projects.Add(new Project("Substation Z", 200));
projects.Add(new Project("Transformer Replacement", 150));
projects.Add(new Project("Cable Upgrade", 100));

// Find a project
Project found = projects.Find(p => p.ProjectName == "Substation Z");
if (found != null)
{
    found.LogHours(25);
}

// Calculate total budget
decimal totalBudget = 0;
foreach (Project p in projects)
{
    totalBudget += p.BudgetedHours;
}
Console.WriteLine($"Total budget: {totalBudget} hours");

// Find projects over budget
foreach (Project p in projects)
{
    if (p.IsOverBudget())
        Console.WriteLine($"{p.ProjectName} is over budget!");
}
```

### Real Project Connection

In the Engineering Project Manager:

1. **Project class**: Represents a project with budget, status, hours
2. **Employee class**: Represents an employee with name, hourly rate, skills
3. **TimeEntry class**: Represents logged hours linking employee and project
4. **Collections**: Lists of projects, employees, time entries

The UI forms create and manipulate these objects, displaying their data and calling their methods.

---

## Key Takeaways

1. **Classes model real-world entities**: Think about data and behavior
2. **Properties provide controlled access**: Validation happens automatically
3. **Methods encapsulate behavior**: Objects know how to do things
4. **Constructors initialize objects**: Ensure valid starting state
5. **Objects are independent**: Each maintains its own state
6. **Collections manage multiple objects**: Use List<T> to work with many objects

---

## Next Steps

In the next lesson, you'll learn about **encapsulation**—how to protect your data and enforce business rules through access control.
