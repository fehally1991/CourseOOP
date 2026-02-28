# Lesson 3: Asynchronous Programming for Responsive Applications

## Learning Objectives

After completing this lesson, you will understand:

- Why asynchronous programming is essential for responsive applications
- The difference between synchronous and asynchronous code
- How async/await works under the hood
- Tasks and Task<T> as the foundation of async
- Common async patterns and best practices
- How to apply async/await in the Project Manager system

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

**Async/Await** is how C# performs long-running or I/O work without freezing the UI thread.

In desktop apps, the UI must stay responsive.
In web apps, the server must handle many requests without blocking threads.

Async is not “faster code”. It is **non-blocking code**.

### Why it matters

Your tool will do I/O:
- database queries
- network calls (APIs, devices)
- file read/write (reports)

If you block, the user experiences “the app is stuck”.

### When to use it (and when not to)

Use async for:
- I/O operations (network, disk, database)
- long operations that should not block the UI

Avoid async for:
- trivial CPU-only computations
- wrapping sync work in `Task.Run()` without a real reason

### Where you will see it in real systems

- loading dashboards
- saving forms
- generating reports
- calling external systems

### How it works (mental model)

`await` yields control until the operation completes.
The thread is free to do other work.
When the awaited task finishes, execution continues.

### Common pitfalls

- forgetting to `await` (fire-and-forget bugs)
- deadlocks (mixing sync waits with async)
- doing CPU-heavy work on the UI thread

---

## Part 2: Implementing Async/Await (Practice - 40%)

### Async Project Manager

```csharp
public class AsyncProjectManager
{
    private IProjectDatabase database;
    
    public AsyncProjectManager(IProjectDatabase database)
    {
        this.database = database;
    }
    
    public async Task SaveProjectAsync(Project project)
    {
        try
        {
            await database.SaveProjectAsync(project);
            Console.WriteLine($"Project {project.ProjectName} saved");
        }
        catch (DatabaseException ex)
        {
            Console.WriteLine($"Error saving project: {ex.Message}");
            throw;
        }
    }
    
    public async Task<Project> LoadProjectAsync(int projectId)
    {
        try
        {
            return await database.GetProjectAsync(projectId);
        }
        catch (DatabaseException ex)
        {
            Console.WriteLine($"Error loading project: {ex.Message}");
            return null;
        }
    }
    
    public async Task SaveAllProjectsAsync(List<Project> projects)
    {
        var tasks = projects.Select(p => SaveProjectAsync(p));
        await Task.WhenAll(tasks);
        Console.WriteLine("All projects saved");
    }
    
    public async Task<List<Project>> LoadAllProjectsAsync()
    {
        try
        {
            return await database.GetAllProjectsAsync();
        }
        catch (DatabaseException ex)
        {
            Console.WriteLine($"Error loading projects: {ex.Message}");
            return new List<Project>();
        }
    }
    
    public async Task ProcessProjectsAsync(List<Project> projects)
    {
        foreach (var project in projects)
        {
            Console.WriteLine($"Processing {project.ProjectName}...");
            await Task.Delay(1000);
            project.Status = "Processed";
            await SaveProjectAsync(project);
        }
    }
}

public interface IProjectDatabase
{
    Task SaveProjectAsync(Project project);
    Task<Project> GetProjectAsync(int id);
    Task<List<Project>> GetAllProjectsAsync();
}
```

### Usage in WinForms

```csharp
public partial class ProjectForm : Form
{
    private AsyncProjectManager manager;
    
    public ProjectForm()
    {
        InitializeComponent();
        var database = new MockProjectDatabase();
        manager = new AsyncProjectManager(database);
    }
    
    private async void SaveButton_Click(object sender, EventArgs e)
    {
        try
        {
            var project = new StandardProject(1, "New Project", 200);
            await manager.SaveProjectAsync(project);
            MessageBox.Show("Project saved successfully!");
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Error: {ex.Message}");
        }
    }
    
    private async void LoadButton_Click(object sender, EventArgs e)
    {
        try
        {
            var projects = await manager.LoadAllProjectsAsync();
            listBox1.DataSource = projects.Select(p => p.ProjectName).ToList();
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Error: {ex.Message}");
        }
    }
}
```

### Real Project Connection

In the Engineering Project Manager:

1. **Database operations**: Load/save projects asynchronously
2. **UI responsiveness**: Long operations don't freeze the interface
3. **Parallel operations**: Save multiple projects simultaneously
4. **Error handling**: Graceful error handling in async operations
5. **User experience**: Application remains responsive

---

## Key Takeaways

1. **Async/await prevents blocking**: UI remains responsive
2. **Tasks represent async operations**: Foundation of async programming
3. **Await doesn't create threads**: Efficient use of thread pool
4. **Async all the way**: Propagate async upward
5. **Error handling works**: Try/catch works in async methods
6. **Parallel operations**: Use Task.WhenAll for multiple operations

---

## Next Steps

In the next lesson, you'll learn about **Exception Handling**—how to build robust systems that handle errors gracefully.
