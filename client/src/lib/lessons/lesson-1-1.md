# Lesson 1: From Ladder Logic to Objects

## Learning Objectives

After completing this lesson, you will understand:

- The fundamental difference between sequential/imperative programming and object-oriented programming
- What an object is, how it differs from a class, and why this distinction matters
- The core principles that make OOP powerful: encapsulation, abstraction, modularity, and state management
- How OOP relates to real-world problem modeling and why it's superior to tag-based systems for complex applications
- The transition path from PLC thinking to OOP thinking
- How the .NET ecosystem and C# enable you to build professional applications

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

In automation, you work with **signals** and **equipment**. In C#, you work with **types** and **objects**.

Object-Oriented Programming (OOP) is a way to model real-world things (projects, sites, devices, alarms) as **objects** that contain both **data** and **behavior**.

### Why it matters

Because large systems cannot be managed as a flat list of variables and functions.

OOP helps you:
- group related data together (one object instead of 20 separate variables)
- prevent invalid states (encapsulation)
- reuse logic safely (inheritance/composition)
- extend behavior without breaking existing code (polymorphism)

### When to use it (and when not to)

Use OOP when your domain has “things” with identity and behavior (projects, devices, users).

Avoid over-OOP when:
- you only need a small script
- your data is purely tabular and short-lived
- a simple function + data structure is enough

### Where you will see it in real systems

Every serious engineering tool is object-based:
- device configuration screens
- alarm catalogs
- event logs
- report builders

Even when the UI is a table, the code behind it is usually objects and collections.

### How it works (mental model)

The mental model is: **a class is a blueprint**, an **object is an instance**.

A class defines:
- fields/properties (data)
- methods (behavior)

At runtime, you create objects, store them in collections, and let them interact.

### Your Background: PLC Programming and Ladder Logic

You've spent years programming PLCs with ladder logic. In that world, you think in terms of:

- **Inputs and Outputs**: Sensors provide inputs, actuators consume outputs
- **State**: Flags, timers, counters that track what's happening
- **Sequences**: Rungs execute in order, scanning continuously
- **Tags**: Named variables that hold data (pressure, temperature, counts)

Your programs are essentially **state machines**—they respond to inputs and change state, producing outputs.

This is **imperative programming**: you tell the computer exactly what to do, step by step.

### The Problem with Imperative Programming at Scale

Ladder logic works well for small systems. But imagine building a system to manage:

- 50 projects
- 100 employees
- 1000 tasks
- Complex relationships between them

Using tags and imperative logic becomes chaotic:

```
PROJECT_001_NAME
PROJECT_001_BUDGET
PROJECT_001_STATUS
PROJECT_002_NAME
PROJECT_002_BUDGET
PROJECT_002_STATUS
...
EMPLOYEE_001_NAME
EMPLOYEE_001_RATE
EMPLOYEE_001_PROJECTS
...
```

This approach has problems:

1. **No structure**: Tags are just a flat list. No inherent organization.
2. **No protection**: Any code can modify any tag. No validation.
3. **Duplication**: You repeat the same logic for each project, employee, etc.
4. **Coupling**: Changes to one part affect everything else.
5. **Scaling nightmare**: Adding new entities means adding more tags and more code.

### Object-Oriented Programming: A Different Paradigm

**Object-oriented programming** (OOP) solves these problems by thinking differently about code organization.

Instead of thinking about **data and procedures separately**, OOP bundles them together into **objects**.

An **object** is a self-contained unit that:

1. **Owns its data**: A project object has its own name, budget, status
2. **Owns its behavior**: A project object knows how to calculate costs, log hours, validate budget
3. **Protects its data**: Only the project object can modify its own data (through controlled methods)
4. **Knows its relationships**: A project knows which employees are assigned to it

### What is an Object?

An **object** is a concrete instance of a concept. It has:

1. **Identity**: Each object is unique. Two projects with the same name are still different projects.
2. **State**: The object's current data (name, budget, hours spent)
3. **Behavior**: What the object can do (calculate cost, log time, validate budget)

Think of a project object like a real project:

- **Identity**: "Substation Z Upgrade" (specific project, not just any project)
- **State**: Budget 200 hours, 50 hours spent, status "In Progress"
- **Behavior**: Can log hours (changes state), can calculate remaining budget, can check if over budget

### What is a Class?

A **class** is a blueprint or template. It defines:

- What properties all objects of this type will have
- What methods all objects of this type can perform
- What rules govern their behavior

Think of a class like a blueprint for a house. The blueprint defines:

- How many rooms
- Where the doors go
- How the electrical system works

But the blueprint is not a house. A house is a concrete instance built from the blueprint.

Similarly:

- **Class**: The definition of what a Project is
- **Object**: A specific project instance (Substation Z Upgrade)

### The Four Core OOP Principles

**1. Encapsulation**: Bundling data and methods together, and controlling access

```csharp
public class Project
{
    private decimal budgetedHours;  // Data is private
    
    public decimal BudgetedHours    // Access through property
    {
        get { return budgetedHours; }
        set { budgetedHours = value; }
    }
}
```

**2. Abstraction**: Hiding complexity, showing only what's necessary

```csharp
// Users don't need to know HOW cost is calculated
// They just call the method
decimal cost = project.CalculateTotalCost();
```

**3. Modularity**: Organizing code into independent, reusable pieces

```csharp
// Each class has a single responsibility
public class Project { }
public class Employee { }
public class TimeEntry { }
```

**4. State Management**: Objects maintain their own state and behavior

```csharp
Project project1 = new Project();
Project project2 = new Project();

// Each object has its own state
project1.BudgetedHours = 200;
project2.BudgetedHours = 100;
```

### From Ladder Logic to OOP Thinking

| Aspect | Ladder Logic | OOP |
|--------|--------------|-----|
| **Organization** | Flat list of tags | Organized into classes |
| **Data Protection** | Anyone can modify any tag | Data protected by encapsulation |
| **Reusability** | Copy-paste code for each entity | Reuse classes for similar entities |
| **Relationships** | Implicit, hard-coded | Explicit, through object references |
| **Scaling** | Becomes chaotic | Scales naturally |
| **Maintenance** | Changes ripple everywhere | Changes are localized |

### Why OOP is Superior for Complex Systems

OOP excels because it models the **real world**:

- In the real world, a project IS a thing. OOP has objects that represent projects.
- In the real world, a project HAS properties (name, budget). OOP objects have properties.
- In the real world, a project CAN DO things (track time, calculate cost). OOP objects have methods.
- In the real world, projects are independent. OOP objects are independent.

This alignment between **real-world concepts** and **code structure** makes OOP systems:

- Easier to understand
- Easier to modify
- Easier to extend
- Less error-prone

---

## Part 2: Your First Objects (Practice - 40%)

### Creating Your First Class

```csharp
public class Project
{
    // Properties (data)
    public string ProjectName { get; set; }
    public decimal BudgetedHours { get; set; }
    public string Status { get; set; }
    
    // Method (behavior)
    public void LogHours(decimal hours)
    {
        // This method modifies the object's state
    }
}
```

### Creating Objects from the Class

```csharp
// Create two project objects
Project project1 = new Project();
project1.ProjectName = "Substation Z Upgrade";
project1.BudgetedHours = 200;
project1.Status = "In Progress";

Project project2 = new Project();
project2.ProjectName = "Transformer Replacement";
project2.BudgetedHours = 150;
project2.Status = "Planning";

// Each object is independent
project1.BudgetedHours = 300;  // Doesn't affect project2
```

### Objects Know Their Own Data

```csharp
// Each object maintains its own state
Console.WriteLine(project1.ProjectName);  // "Substation Z Upgrade"
Console.WriteLine(project2.ProjectName);  // "Transformer Replacement"

// Even with identical data, they're different objects
Project project3 = new Project();
project3.ProjectName = "Substation Z Upgrade";  // Same name as project1
project3.BudgetedHours = 200;                   // Same budget as project1

// But they're still different objects
// Modifying one doesn't affect the other
```

### Real Project Connection

In the Engineering Project Manager you're building:

1. **Each project is an object**: Not just tags, but a Project object with its own data and behavior
2. **Each employee is an object**: An Employee object with name, hourly rate, skills
3. **Each time entry is an object**: A TimeEntry object linking employee, project, and hours
4. **Objects work together**: A project knows its employees, employees know their time entries

---

## Key Takeaways

1. **OOP is a different way of thinking**: Objects bundle data and behavior together
2. **Objects model the real world**: Projects, employees, tasks are real things, so they're objects
3. **Classes are blueprints**: They define what objects of a type look like
4. **Objects are instances**: Each object is independent and maintains its own state
5. **Encapsulation protects data**: Objects control access to their data through properties and methods
6. **OOP scales**: As systems grow, OOP organization becomes increasingly valuable

---

## Next Steps

In the next lesson, you'll set up Visual Studio and create your first WinForms application. You'll see how to build a user interface and connect it to your objects.
