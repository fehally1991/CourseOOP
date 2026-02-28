# Lesson 1: Deployment and Environments - Solving 'It Works on My Machine'

## Learning Objectives

After completing this lesson, you will understand:

- What 'publish' means in .NET and how it differs from 'run'
- How environments (Dev/Staging/Prod) change configuration
- How to manage appsettings safely (including secrets)
- How to think about deployment like an engineer: checklists and repeatability
- How to prepare the Project Manager for real-world installation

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

### Why Deployment Is Part of Engineering

In automation, you don't stop at writing logic.
You commission.
You document.
You validate.

Software is the same.

### Environments (how the same code behaves differently)

Environments let the **same code** behave differently without edits:

- Development: local debugging defaults
- Staging: production-like settings for validation
- Production: real settings + strict security

The key idea: your deployment should be **configuration-driven**, not “open the code and change a line”.

### appsettings Strategy

- `appsettings.json`: defaults
- `appsettings.Development.json`: local
- `appsettings.Production.json`: production

### Secrets

Never commit secrets.
Use:
- environment variables
- user secrets (dev)
- secret stores (prod)

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Add Environment-Specific Settings

Define different connection strings per environment.

### Step 2: Publish the App

Use `dotnet publish` or Visual Studio publish.
Confirm the output runs without your dev machine.

### Step 3: Deployment Checklist

- correct environment
- correct database
- logs enabled
- health check page

Treat this like a commissioning checklist.

---

## Exercises (Do These Before Moving On)

1) Create appsettings for Production and switch environment to verify which settings load.
2) Publish the app and run it from the published folder.
3) Write a simple deployment checklist for your own future self.

---

## Key Takeaways

1. Publishing is how you ship; running is how you develop.
2. Environments must change configuration without code changes.
3. Secrets are not configuration files—keep them out of git.
4. Repeatable deployment is professional engineering.

---

## Next Steps

Next, you'll add logging and global error handling so you can diagnose issues in real deployments.
