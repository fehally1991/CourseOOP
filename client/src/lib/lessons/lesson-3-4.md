# Lesson 4: Exception Handling - Building Robust Systems

## Learning Objectives

After completing this lesson, you will understand:

- What exceptions are and why they matter
- The try-catch-finally pattern
- Different exception types and when to use them
- How to create custom exceptions
- Exception handling best practices
- How to build robust error handling in the Project Manager system

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

**Exceptions** are how .NET communicates failures with context (message + type + stack trace).

They are not just “errors”. They are structured signals that something went wrong and normal flow cannot continue safely.

### Why it matters

Real systems fail.
A professional application:
- detects failures early
- stops unsafe operations
- logs details for diagnostics
- shows a friendly message to the user

### When to use it (and when not to)

Throw exceptions when:
- inputs are invalid and the operation cannot continue
- a dependency fails (DB, network, file)
- an invariant is broken (impossible state)

Don’t use exceptions for:
- normal branching (“if it’s not found, throw” when not-found is expected)
- control flow inside loops

### Where you will see it in real systems

- data validation
- IO failures
- parsing failures
- integration failures

### How it works (mental model)

Exceptions bubble up the call stack until caught.
Catch them at boundaries (UI/API), log details, and translate into user-facing feedback.

### Common pitfalls

- catching everything too early and hiding the real problem
- rethrowing without context
- swallowing exceptions (no logs) and “continuing” in an unknown state

---

## Part 2: Implementing Exception Handling (Practice - 40%)

### Robust Project Manager

```csharp
public class RobustProjectManager
{
    private List<Project> projects = new List<Project>();
    private IProjectDatabase database;
    
    public RobustProjectManager(IProjectDatabase database)
    {
        this.database = database ?? throw new ArgumentNullException(nameof(database));
    }
    
    public void AddProject(Project project)
    {
        if (project == null)
            throw new ArgumentNullException(nameof(project));
        
        if (string.IsNullOrWhiteSpace(project.ProjectName))
            throw new ArgumentException("Project name cannot be empty");
        
        projects.Add(project);
    }
    
    public Project GetProjectById(int id)
    {
        try
        {
            var project = projects.FirstOrDefault(p => p.EntityId == id);
            if (project == null)
                throw new ProjectException($"Project with ID {id} not found");
            return project;
        }
        catch (Exception ex)
        {
            throw new ProjectException("Error retrieving project", ex);
        }
    }
    
    public void LogHours(int projectId, decimal hours)
    {
        try
        {
            if (hours < 0)
                throw new ArgumentException("Hours cannot be negative");
            
            var project = GetProjectById(projectId);
            project.LogHours(hours);
        }
        catch (BudgetExceededException ex)
        {
            Console.WriteLine($"Warning: {ex.Message}");
            // Could log to database, send alert, etc.
        }
        catch (ArgumentException ex)
        {
            Console.WriteLine($"Invalid input: {ex.Message}");
            throw;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Unexpected error: {ex.Message}");
            throw;
        }
    }
    
    public void SaveProject(int projectId)
    {
        try
        {
            var project = GetProjectById(projectId);
            database.Save(project);
            Console.WriteLine($"Project {project.ProjectName} saved");
        }
        catch (ProjectException ex)
        {
            Console.WriteLine($"Project error: {ex.Message}");
            throw;
        }
        catch (DatabaseException ex)
        {
            Console.WriteLine($"Database error: {ex.Message}");
            throw new ProjectException("Failed to save project", ex);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Unexpected error: {ex.Message}");
            throw;
        }
    }
    
    public void SaveAllProjects()
    {
        var errors = new List<Exception>();
        
        foreach (var project in projects)
        {
            try
            {
                SaveProject(project.EntityId);
            }
            catch (Exception ex)
            {
                errors.Add(ex);
            }
        }
        
        if (errors.Count > 0)
        {
            throw new ProjectException($"Errors saving {errors.Count} projects");
        }
    }
}

// Custom exceptions
public class ProjectException : Exception
{
    public ProjectException(string message) : base(message) { }
    public ProjectException(string message, Exception innerException) 
        : base(message, innerException) { }
}

public class BudgetExceededException : ProjectException
{
    public decimal ActualHours { get; set; }
    public decimal BudgetedHours { get; set; }
    
    public BudgetExceededException(decimal actual, decimal budgeted)
        : base($"Budget exceeded: {actual} hours vs {budgeted} budgeted")
    {
        ActualHours = actual;
        BudgetedHours = budgeted;
    }
}

public class DatabaseException : Exception
{
    public DatabaseException(string message) : base(message) { }
    public DatabaseException(string message, Exception innerException) 
        : base(message, innerException) { }
}
```

### Usage in WinForms

```csharp
public partial class ProjectForm : Form
{
    private RobustProjectManager manager;
    
    public ProjectForm()
    {
        InitializeComponent();
        var database = new MockProjectDatabase();
        manager = new RobustProjectManager(database);
    }
    
    private void LogHoursButton_Click(object sender, EventArgs e)
    {
        try
        {
            int projectId = int.Parse(projectIdTextBox.Text);
            decimal hours = decimal.Parse(hoursTextBox.Text);
            
            manager.LogHours(projectId, hours);
            MessageBox.Show("Hours logged successfully");
        }
        catch (FormatException ex)
        {
            MessageBox.Show("Invalid input format");
        }
        catch (BudgetExceededException ex)
        {
            MessageBox.Show($"Warning: {ex.Message}");
        }
        catch (ProjectException ex)
        {
            MessageBox.Show($"Project error: {ex.Message}");
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Unexpected error: {ex.Message}");
        }
    }
    
    private void SaveButton_Click(object sender, EventArgs e)
    {
        try
        {
            manager.SaveAllProjects();
            MessageBox.Show("All projects saved");
        }
        catch (ProjectException ex)
        {
            MessageBox.Show($"Error: {ex.Message}");
        }
    }
}
```

### Real Project Connection

In the Engineering Project Manager:

1. **Input validation**: Check parameters, throw ArgumentException
2. **Business logic errors**: Throw custom exceptions (BudgetExceededException)
3. **Database errors**: Catch and wrap database exceptions
4. **User feedback**: Display error messages appropriately
5. **Logging**: Log errors for debugging and analysis

---

## Key Takeaways

1. **Exceptions are errors**: Handle them gracefully
2. **Try-catch-finally pattern**: Catch errors, ensure cleanup
3. **Specific exceptions**: Catch specific types, not generic Exception
4. **Custom exceptions**: Create domain-specific exceptions
5. **Throw early**: Validate inputs, throw when invalid
6. **Resource management**: Use `using` for cleanup

---

## Module 3 Complete!

You've now mastered:
- Collections and generics for managing multiple objects
- LINQ for querying and transforming data
- Async/await for responsive applications
- Exception handling for robust systems

In Module 4, you'll learn about **Debugging, Building, and Deployment**—the tools and techniques for shipping production-ready applications.
