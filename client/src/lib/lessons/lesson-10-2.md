# Lesson 2: Logging and Error Handling - Observability for Real Systems

## Learning Objectives

After completing this lesson, you will understand:

- Why logs are the primary debugging tool in production
- How to structure logs so they are searchable and useful
- How to implement global error handling and friendly UI feedback
- How to correlate failures to requests/actions
- How to build a 'diagnostics mindset' like troubleshooting a plant issue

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

### Logs Are Like Event Records

In relays and SCADA, you rely on:
- SER
- alarms
- diagnostics

In web apps, you rely on logs.

### This is not an exceptions lesson

You already learned what exceptions are in Phase 1.
This lesson is about **what you do in production**:
- log with context
- convert failures to consistent responses
- help the user recover

### Bad Logs vs Useful Logs

Bad:
- "Error occurred"

Good:
- what operation
- which entity id
- what user/site
- exception details

### Global Error Handling

You want:
- the user sees a friendly message
- the system logs the full details

Never show raw exceptions to users in production.

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Add Structured Logging

Use the built-in logging abstractions.
Log important operations:
- create/update/delete
- API calls
- database failures

### Step 2: Add Global Exception Handling

For the backend:
- exception middleware
- consistent error responses

For the UI:
- an error boundary or a shared notification component

### Step 3: Add a Minimal Diagnostics Page

Show:
- environment
- build version
- last error summary

This is extremely helpful in the field.

---

## Exercises (Do These Before Moving On)

1) Log every CRUD operation with ProjectId and action name.
2) Implement a consistent error response from the API and show a friendly message in UI.
3) Create a diagnostics page that displays environment and app version.

---

## Key Takeaways

1. Logs are production debugging; treat them like SER.
2. Structured logs are searchable; random text is not.
3. Global error handling protects users and improves maintainability.
4. Diagnostics features reduce downtime.

---

## Next Steps

Next, you'll add authentication and authorization so your app can be used safely in real organizations.
