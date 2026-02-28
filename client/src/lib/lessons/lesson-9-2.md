# Lesson 2: EF Core Setup - DbContext, Migrations, and SQLite/SQL Server

## Learning Objectives

After completing this lesson, you will understand:

- What EF Core is and why it matters for business applications
- How DbContext represents your database session
- How migrations evolve your schema safely
- How to choose SQLite vs SQL Server for your scenario
- How to keep the data layer clean and testable

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

This lesson introduces a Blazor/Web system concept that you will apply directly to the Engineering Project Manager.

### Why it matters

Because web apps demand clear boundaries between UI, state, services, and data access—otherwise the system becomes fragile.

### When to use it (and when not to)

Use these patterns whenever the app grows beyond a few pages and a few components.

### Where you will see it in real systems

Production tools: dashboards, admin panels, reporting apps, customer portals.

### How it works (mental model)

Define a mental model first (what runs where, who owns state, how data flows), then implement with small, testable building blocks.

### EF Core in One Sentence

EF Core lets you work with a database using C# objects while keeping control over schema evolution.

### Why Engineers Should Care (the EF Core angle)

In automation, you respect **change control**:
- you don’t rewire a panel without a drawing update
- you don’t change logic without tracking what changed

A database schema is the same. EF Core migrations give you **traceable, repeatable change control** for your data model.

You are not only “connecting to a database”. You are building a system that can:
- evolve safely (new columns, new tables)
- be deployed repeatedly (dev → staging → production)
- be restored and audited (you can reproduce the schema at any time)

### SQLite vs SQL Server

- SQLite: simple, local, fast setup
- SQL Server: enterprise, shared, advanced features

Start with SQLite for learning; keep your architecture portable.

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Create the DbContext

```csharp
public class AppDbContext : DbContext
{
    public DbSet<ProjectEntity> Projects => Set<ProjectEntity>();

    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
}
```

### Step 2: Register EF Core

```csharp
builder.Services.AddDbContext<AppDbContext>(opt =>
    opt.UseSqlite(builder.Configuration.GetConnectionString("AppDb")));
```

### Step 3: Add Migrations

- Create migration
- Apply migration
- Verify schema

### Step 4: Seed Basic Data

Seed a couple of projects so the dashboard isn't empty on first run.

---

## Exercises (Do These Before Moving On)

1) Create a migration that adds a new column `SiteName` to projects.
2) Seed 3 projects and confirm the dashboard loads them from the database.
3) Switch from SQLite to SQL Server (config-only) and list the steps.

---

## Key Takeaways

1. DbContext is the gateway to the database.
2. Migrations make schema evolution safe and repeatable.
3. SQLite is great for learning and small deployments; SQL Server is for shared enterprise use.
4. Keep EF Core concerns inside the data layer.

---

## Next Steps

Next, you'll implement repository/service layers so your UI remains independent from EF Core details.
