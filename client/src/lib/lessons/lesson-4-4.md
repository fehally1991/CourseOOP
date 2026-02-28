# Lesson 4: Best Practices and Project Structure

## Learning Objectives

After completing this lesson, you will understand:

- Generic project structure patterns that work for both WinForms and Blazor
- The Repository pattern for data access
- The Service layer pattern for business logic
- Dependency injection and inversion of control
- Key differences between WinForms (desktop) and Blazor (web) applications
- How to design applications that can transition from desktop to web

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

### Project Structure Philosophy

A well-organized project has clear separation of concerns:

```
Project/
├── Models/              (Domain objects)
├── Services/            (Business logic)
├── Data/                (Data access)
├── UI/                  (User interface)
└── Utilities/           (Helpers)
```

Each layer has a specific responsibility and minimal dependencies on other layers.

### Layered Architecture

**Layered architecture** organizes code into horizontal layers:

```
┌─────────────────────────────────┐
│   Presentation Layer (UI)       │  WinForms or Blazor
├─────────────────────────────────┤
│   Service Layer (Business Logic)│  ProjectService, EmployeeService
├─────────────────────────────────┤
│   Data Layer (Repositories)     │  ProjectRepository, EmployeeRepository
├─────────────────────────────────┤
│   Models (Domain Objects)       │  Project, Employee
└─────────────────────────────────┘
```

Each layer depends only on layers below it. The UI doesn't know about data access; it only knows about services.

### The Repository Pattern

The **Repository pattern** abstracts data access:

```csharp
// Interface defines what data access looks like
public interface IProjectRepository
{
    Project GetById(int id);
    List<Project> GetAll();
    void Add(Project project);
    void Update(Project project);
    void Delete(int id);
}

// Implementation handles database details
public class ProjectRepository : IProjectRepository
{
    private readonly ProjectDbContext context;
    
    public Project GetById(int id)
    {
        return context.Projects.FirstOrDefault(p => p.EntityId == id);
    }
    
    public List<Project> GetAll()
    {
        return context.Projects.ToList();
    }
    
    // ... other methods
}
```

Benefits:
- UI doesn't know about database
- Easy to swap implementations (SQL, file, mock)
- Easy to test (use mock repository)
- Database changes don't affect UI

### The Service Layer Pattern

The **Service layer** contains business logic:

```csharp
// Service uses repositories, not database directly
public class ProjectService
{
    private readonly IProjectRepository repository;
    
    public ProjectService(IProjectRepository repository)
    {
        this.repository = repository;
    }
    
    public void LogHours(int projectId, decimal hours)
    {
        // Business logic
        if (hours < 0)
            throw new ArgumentException("Hours cannot be negative");
        
        var project = repository.GetById(projectId);
        if (project == null)
            throw new ProjectException("Project not found");
        
        if (project.SpentHours + hours > project.BudgetedHours)
            throw new BudgetExceededException(project.SpentHours + hours, project.BudgetedHours);
        
        project.LogHours(hours);
        repository.Update(project);
    }
    
    public decimal GetTotalBudget()
    {
        var projects = repository.GetAll();
        return projects.Sum(p => p.Budget);
    }
}
```

Benefits:
- Business logic is separate from UI
- Easy to test business logic
- Services can be reused by multiple UIs
- Changes to business logic don't affect UI

### Dependency Injection

**Dependency Injection (DI)** provides dependencies to classes:

```csharp
// Bad: Class creates its own dependencies
public class ProjectService
{
    private ProjectRepository repository = new ProjectRepository();
    
    public void SaveProject(Project project)
    {
        repository.Save(project);
    }
}

// Good: Dependencies are injected
public class ProjectService
{
    private readonly IProjectRepository repository;
    
    public ProjectService(IProjectRepository repository)
    {
        this.repository = repository;
    }
    
    public void SaveProject(Project project)
    {
        repository.Save(project);
    }
}
```

Benefits:
- Easy to test (inject mock repository)
- Easy to swap implementations
- Classes don't create their own dependencies

### WinForms vs. Blazor

| Aspect | WinForms | Blazor |
|--------|----------|--------|
| **Type** | Desktop application | Web application |
| **Execution** | Local machine | Server or browser |
| **State** | Persistent (application lifetime) | Stateless (request-based) |
| **UI Updates** | Direct (immediate) | HTTP requests (async) |
| **Deployment** | Install on machine | Deploy to web server |
| **User Sessions** | Single user | Multiple users |
| **Scalability** | Limited to one machine | Scales horizontally |

### Desktop Applications (WinForms)

**Characteristics**:

- Single user per instance
- Persistent state during session
- Direct UI updates
- Local data access
- Installed on user's machine

**Architecture**:

```
WinForms UI
    ↓
ProjectService
    ↓
ProjectRepository
    ↓
Local Database or File
```

### Web Applications (Blazor)

**Characteristics**:

- Multiple concurrent users
- Stateless (each request is independent)
- Async UI updates
- Remote data access
- Deployed on server

**Architecture**:

```
Browser (Blazor Client)
    ↓ HTTP
Blazor Server
    ↓
ProjectService
    ↓
ProjectRepository
    ↓
Database
```

### Transitioning from Desktop to Web

To make code reusable between WinForms and Blazor:

1. **Keep business logic in services**: Services work in both
2. **Use repositories for data access**: Both can use same repository interface
3. **Separate UI from logic**: UI is different, logic is shared
4. **Use dependency injection**: Easy to swap implementations
5. **Design for async**: Blazor is async-first

### SOLID Principles

**S - Single Responsibility**: Each class has one reason to change

```csharp
// Bad: ProjectService does too much
public class ProjectService
{
    public void SaveProject(Project project)
    {
        // Validate
        // Save to database
        // Send email notification
        // Update UI
    }
}

// Good: Each class has one responsibility
public class ProjectService
{
    private readonly IProjectRepository repository;
    
    public void SaveProject(Project project)
    {
        repository.Save(project);
    }
}

public class ProjectNotificationService
{
    public void NotifyProjectSaved(Project project)
    {
        // Send email
    }
}
```

**O - Open/Closed**: Open for extension, closed for modification

```csharp
// Use interfaces to extend without modifying
public interface IProjectRepository
{
    void Save(Project project);
}

// Can add new implementations without changing existing code
public class SqlProjectRepository : IProjectRepository { }
public class FileProjectRepository : IProjectRepository { }
```

**L - Liskov Substitution**: Subtypes must be substitutable

```csharp
// Any IProjectRepository can be used interchangeably
IProjectRepository repo = new SqlProjectRepository();
// OR
repo = new FileProjectRepository();
// Both work the same way
```

**I - Interface Segregation**: Many specific interfaces better than one general

```csharp
// Bad: One large interface
public interface IProjectRepository
{
    void Save(Project project);
    void Delete(int id);
    Project GetById(int id);
    List<Project> GetAll();
    void Archive(int id);
    void Restore(int id);
}

// Good: Specific interfaces
public interface IProjectReader
{
    Project GetById(int id);
    List<Project> GetAll();
}

public interface IProjectWriter
{
    void Save(Project project);
    void Delete(int id);
}
```

**D - Dependency Inversion**: Depend on abstractions, not concretions

```csharp
// Bad: Depends on concrete class
public class ProjectService
{
    private SqlProjectRepository repository = new SqlProjectRepository();
}

// Good: Depends on interface
public class ProjectService
{
    private readonly IProjectRepository repository;
    
    public ProjectService(IProjectRepository repository)
    {
        this.repository = repository;
    }
}
```

---

## Part 2: Implementing Best Practices (Practice - 40%)

### Project Structure Example

```
ProjectManager/
├── Models/
│   ├── Project.cs
│   ├── Employee.cs
│   └── ProjectStatus.cs
├── Services/
│   ├── IProjectService.cs
│   ├── ProjectService.cs
│   ├── IEmployeeService.cs
│   └── EmployeeService.cs
├── Data/
│   ├── IProjectRepository.cs
│   ├── ProjectRepository.cs
│   ├── IEmployeeRepository.cs
│   ├── EmployeeRepository.cs
│   └── ProjectDbContext.cs
├── UI/
│   ├── ProjectForm.cs
│   ├── EmployeeForm.cs
│   └── MainForm.cs
└── Utilities/
    ├── Logger.cs
    └── Validator.cs
```

### Dependency Injection Setup

```csharp
// In Program.cs or startup
public class Startup
{
    public void ConfigureServices(IServiceCollection services)
    {
        // Register repositories
        services.AddScoped<IProjectRepository, ProjectRepository>();
        services.AddScoped<IEmployeeRepository, EmployeeRepository>();
        
        // Register services
        services.AddScoped<IProjectService, ProjectService>();
        services.AddScoped<IEmployeeService, EmployeeService>();
        
        // Register database context
        services.AddScoped<ProjectDbContext>();
    }
}

// In WinForms form
public class ProjectForm : Form
{
    private readonly IProjectService projectService;
    
    public ProjectForm(IProjectService projectService)
    {
        this.projectService = projectService;
    }
    
    private void SaveButton_Click(object sender, EventArgs e)
    {
        var project = new Project { ProjectName = nameTextBox.Text };
        projectService.SaveProject(project);
    }
}
```

### Real Project Connection

In the Engineering Project Manager:

1. **Organize by layer**: Models, Services, Data, UI
2. **Use repositories**: Abstract data access
3. **Create services**: Encapsulate business logic
4. **Inject dependencies**: Make code testable
5. **Design for both platforms**: Code works in WinForms and Blazor

---

## Module 4 Complete!

You've now learned:
- Debugging techniques and Visual Studio debugger
- Building and NuGet packages
- Performance profiling and optimization
- Best practices and project structure

## Course Complete!

You've completed all 4 modules of **Modern C# for Automation Engineers**:

- **Module 1**: OOP Fundamentals
- **Module 2**: Advanced OOP (Inheritance, Polymorphism, Abstraction)
- **Module 3**: Collections, LINQ, Async/Await, Exception Handling
- **Module 4**: Debugging, Building, Performance, Best Practices

**Total**: 16 lessons, approximately 24-28 hours of comprehensive learning

### Next Steps

1. **Build the Project Manager**: Apply what you've learned
2. **Transition to Blazor**: Use the same patterns for web development
3. **Deploy to production**: Use debugging, profiling, and best practices
4. **Continue learning**: Explore Entity Framework Core, ASP.NET Core, and more

---

## Key Takeaways

1. **Separation of concerns**: Each layer has specific responsibility
2. **Repository pattern**: Abstract data access
3. **Service layer**: Encapsulate business logic
4. **Dependency injection**: Make code testable and flexible
5. **Desktop vs. Web**: Understand the differences
6. **SOLID principles**: Design maintainable code
7. **Reusable code**: Design for both WinForms and Blazor

---

## Congratulations!

You've completed the Modern C# for Automation Engineers course. You now have the knowledge to build professional C# applications using object-oriented programming principles, modern development practices, and industry best practices.

The journey from PLC programming to professional C# development is complete. Use these skills to build the Engineering Project and Resource Manager system and beyond!
