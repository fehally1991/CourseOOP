# Lesson 1: Debugging Techniques and Visual Studio Debugger Tools

## Learning Objectives

After completing this lesson, you will understand:

- The difference between debugging and testing
- How to use Visual Studio's debugger effectively
- Breakpoints, watches, and stepping through code
- Debugging async code and multithreaded applications
- Common debugging techniques and strategies
- How to find and fix bugs systematically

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

### What is Debugging?

**Debugging** is the process of finding and fixing bugs (errors) in your code. It's different from testing:

- **Testing**: Verifies that code works correctly
- **Debugging**: Finds why code doesn't work

When a bug occurs, you need to:
1. **Reproduce** the bug consistently
2. **Isolate** the problem to a specific area
3. **Understand** what's causing it
4. **Fix** the root cause
5. **Verify** the fix works

### The Debugging Mindset

Effective debugging requires:

- **Curiosity**: Ask "why" repeatedly
- **Skepticism**: Don't assume anything works
- **Patience**: Bugs hide in unexpected places
- **Systematic approach**: Follow a process, don't guess

### Debugging vs. Print Statements

**Bad approach**: Using Console.WriteLine to debug

```csharp
public void SaveProject(Project project)
{
    Console.WriteLine("SaveProject called");
    Console.WriteLine($"Project: {project.ProjectName}");
    database.Save(project);
    Console.WriteLine("Project saved");
}
```

Problems:
- Clutters your code
- Hard to remove later
- Doesn't show variable state at specific points
- Doesn't let you step through execution

**Good approach**: Using the Visual Studio debugger

The debugger lets you pause execution, inspect variables, and step through code line by line.

### The Debugger: Your Most Powerful Tool

The Visual Studio debugger provides:

- **Breakpoints**: Pause execution at specific lines
- **Watches**: Monitor variable values
- **Call Stack**: See the execution path
- **Locals**: View all local variables
- **Immediate Window**: Execute code while paused
- **Stepping**: Execute code line by line

### Breakpoints

A **breakpoint** pauses execution at a specific line:

```csharp
public void ProcessProject(Project project)
{
    // Breakpoint here - execution pauses
    project.LogHours(10);
    
    // Execution continues from here
    database.Save(project);
}
```

Types of breakpoints:

| Type | Purpose |
|------|---------|
| **Line Breakpoint** | Pause at a specific line |
| **Conditional Breakpoint** | Pause only if condition is true |
| **Function Breakpoint** | Pause when function is called |
| **Exception Breakpoint** | Pause when exception is thrown |

Conditional breakpoint example:

```csharp
// Only break if hours > 100
if (project.SpentHours > 100)
{
    // Breakpoint here with condition: project.SpentHours > 100
}
```

### Stepping Through Code

Once paused at a breakpoint, you can step through code:

| Command | Action |
|---------|--------|
| **Step Over (F10)** | Execute current line, pause at next line |
| **Step Into (F11)** | Enter function calls |
| **Step Out (Shift+F11)** | Exit current function, pause at caller |
| **Continue (F5)** | Resume execution until next breakpoint |

Example:

```csharp
public void ProcessProject(Project project)
{
    // Breakpoint here
    int hours = CalculateHours(project);  // F10: Step over
    // OR F11: Step into CalculateHours
    
    database.Save(project);
}

private int CalculateHours(Project project)
{
    return project.SpentHours;
}
```

### Watches and Locals

**Locals Window**: Shows all variables in current scope

```csharp
public void ProcessProject(Project project)
{
    int hours = 10;
    decimal budget = 1000;
    
    // Locals window shows:
    // project: {Project}
    // hours: 10
    // budget: 1000
}
```

**Watches**: Monitor specific variables across scopes

```csharp
// Watch: project.SpentHours
// Watch: project.BudgetedHours
// Watch: project.SpentHours > project.BudgetedHours
```

### The Call Stack

The **call stack** shows how you got to the current line:

```
CalculateProjectCost (line 45)
  <- ProcessProject (line 32)
    <- OnSaveButtonClick (line 18)
      <- Form1_Load (line 5)
```

This helps you understand the execution path and find where bugs originate.

### Exception Handling in the Debugger

When an exception occurs, the debugger breaks:

```csharp
try
{
    int index = projects[100];  // IndexOutOfRangeException
    // Debugger breaks here
}
catch (IndexOutOfRangeException ex)
{
    // You can see the exception details
}
```

The debugger shows:
- Exception type
- Exception message
- Stack trace
- Variable values at the time of exception

### Debugging Async Code

Debugging async code is tricky because execution is non-linear:

```csharp
public async Task SaveProjectAsync(Project project)
{
    // Breakpoint here
    await database.SaveAsync(project);
    // Breakpoint here - but execution may have paused elsewhere
}
```

Techniques:
- Use breakpoints in both async and sync code
- Watch the call stack to see async operations
- Use the Async Stacks window to see all async operations

### Debugging Strategies

**Strategy 1: Binary Search**

If you don't know where the bug is, divide the code in half:

```csharp
public void ProcessAllProjects()
{
    // Breakpoint here - is bug before or after?
    var projects = GetAllProjects();
    
    // Breakpoint here
    foreach (var project in projects)
    {
        SaveProject(project);
    }
}
```

If bug is before the middle breakpoint, search the first half. Otherwise, search the second half.

**Strategy 2: Reproduce Consistently**

Find the exact steps to reproduce the bug:

1. Start with fresh data
2. Perform exact steps
3. Bug should occur every time

Once you can reproduce it, you can debug it.

**Strategy 3: Understand the Expected Behavior**

Before debugging, know what should happen:

```csharp
// Expected: project.SpentHours should equal 10
// Actual: project.SpentHours equals 0
// Bug: LogHours isn't updating SpentHours
```

---

## Part 2: Debugging in Practice (Practice - 40%)

### Setting Up Debugging

**Enable Debug Build**:

```xml
<!-- In .csproj file -->
<PropertyGroup>
  <Configuration>Debug</Configuration>
  <DebugType>full</DebugType>
  <DebugSymbols>true</DebugSymbols>
</PropertyGroup>
```

**Attach Debugger**:

1. Set breakpoint (click in left margin)
2. Run application (F5)
3. Debugger breaks at breakpoint
4. Inspect variables
5. Step through code

### Debugging the Project Manager

```csharp
public class ProjectManager
{
    public void LogHours(int projectId, decimal hours)
    {
        // Breakpoint 1: Check inputs
        var project = GetProject(projectId);
        
        // Breakpoint 2: Check project state
        if (project == null)
        {
            throw new ProjectException("Project not found");
        }
        
        // Breakpoint 3: Check hours value
        if (hours < 0)
        {
            throw new ArgumentException("Hours cannot be negative");
        }
        
        // Breakpoint 4: Check before update
        decimal oldHours = project.SpentHours;
        project.LogHours(hours);
        
        // Breakpoint 5: Check after update
        decimal newHours = project.SpentHours;
        
        // If newHours didn't change, bug is in Project.LogHours
    }
}
```

### Using the Immediate Window

While paused, execute code in the Immediate Window:

```
? project.ProjectName
"Engineering Dashboard"

? project.SpentHours > project.BudgetedHours
true

? project.GetStatus()
"Over Budget"
```

### Conditional Breakpoints

Break only when a condition is true:

```csharp
public void ProcessProjects(List<Project> projects)
{
    foreach (var project in projects)
    {
        // Breakpoint with condition: project.SpentHours > 100
        // Only breaks if spent hours exceed 100
        SaveProject(project);
    }
}
```

### Real Project Connection

In the Engineering Project Manager:

1. **Debug data loading**: Verify projects load correctly
2. **Debug calculations**: Check budget and hours calculations
3. **Debug state changes**: Verify object state updates
4. **Debug async operations**: Step through database saves
5. **Debug error handling**: Verify exceptions are caught

---

## Key Takeaways

1. **Debugger is powerful**: Use it instead of print statements
2. **Breakpoints control execution**: Pause where you need to investigate
3. **Stepping reveals execution**: Step through code to find bugs
4. **Watches monitor state**: Track variable values
5. **Call stack shows path**: Understand how you got here
6. **Systematic approach**: Reproduce, isolate, understand, fix, verify

---

## Next Steps

In the next lesson, you'll learn about **Building and NuGet Packages**—how to organize your code and manage dependencies.
